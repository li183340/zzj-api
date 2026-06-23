import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, LessThan, Like, Repository } from 'typeorm';
import { RedisService } from '../redis/redis.service';
import * as moment from 'moment'
import { HosGuahao } from 'src/api/guahao/entities/guahao.entity';
import { HosMzjf } from 'src/api/mzjf/entities/mzjf.entity';
import { HosZyyj } from 'src/api/zyyj/entities/zyyj.entity';
import { Statistic } from './entities/statistic.entity';
import { PrintStatistic } from './entities/print-statistic.entity';
import { Terminal } from 'src/api/terminal/entities/terminal.entity';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(HosGuahao, 'zzj') private readonly guahaoRepository: Repository<HosGuahao>,
    @InjectRepository(HosMzjf, 'zzj') private readonly mzjfRepository: Repository<HosMzjf>,
    @InjectRepository(HosZyyj, 'zzj') private readonly zyyjRepository: Repository<HosZyyj>,
    @InjectRepository(Statistic, 'zzj') private readonly statisticRepository: Repository<Statistic>,
    @InjectRepository(PrintStatistic, 'zzj') private readonly printStatisticRepository: Repository<PrintStatistic>,
    @InjectRepository(Terminal, 'zzj') private readonly terminalRepository: Repository<Terminal>,
    private readonly redisService: RedisService
  ) { }

  /** 到次日 0 点的剩余秒数（与日历日对齐的缓存 TTL） */
  private secondsUntilTomorrow(): number {
    const tomorrowStart = moment().add(1, 'day').startOf('day').valueOf();
    return Math.max(60, Math.floor((tomorrowStart - Date.now()) / 1000));
  }

  /** 按自然年分组统计每月条数，每表 1 次查询（MySQL DATE_FORMAT） */
  private async countByYearMonthGrouped(
    repo: Repository<{ create_time: string }>,
    year: number,
  ): Promise<Record<string, number>> {
    const start = `${year}-01-01 00:00:00`;
    const end = `${year + 1}-01-01 00:00:00`;
    const rows: { ym: string; cnt: string }[] = await repo
      .createQueryBuilder('t')
      .select(`DATE_FORMAT(t.create_time, '%Y-%m')`, 'ym')
      .addSelect('COUNT(*)', 'cnt')
      .where('t.create_time >= :start AND t.create_time < :end', { start, end })
      .groupBy(`DATE_FORMAT(t.create_time, '%Y-%m')`)
      .getRawMany();
    const map: Record<string, number> = {};
    for (const r of rows) {
      map[r.ym] = Number(r.cnt);
    }
    return map;
  }

  async dayCount() {
    try {
      let dayNumber = await this.redisService.getValue('dayNumber')
      if (dayNumber) {
        return { response: { response: JSON.parse(dayNumber) }, ok: true }
      } else {
        const yesterday = moment().subtract(1, 'days').format('YYYY-MM-DD');
        const yStart = `${yesterday} 00:00:00`;
        const yEndExcl = moment(yesterday).add(1, 'day').format('YYYY-MM-DD') + ' 00:00:00';
        const secondsRemaining = this.secondsUntilTomorrow();

        const [gh, ghCount, mz, mzCount, zyyj, zyCount] = await Promise.all([
          this.guahaoRepository
            .createQueryBuilder('g')
            .where('g.status < :st', { st: 6 })
            .andWhere('g.create_time >= :yStart', { yStart })
            .andWhere('g.create_time < :yEndExcl', { yEndExcl })
            .getCount(),
          this.guahaoRepository.count({ where: { status: LessThan(6) } }),
          this.mzjfRepository
            .createQueryBuilder('m')
            .where('m.status < :st', { st: 6 })
            .andWhere('m.create_time >= :yStart', { yStart })
            .andWhere('m.create_time < :yEndExcl', { yEndExcl })
            .getCount(),
          this.mzjfRepository.count({ where: { status: LessThan(6) } }),
          this.zyyjRepository
            .createQueryBuilder('z')
            .where('z.status < :st', { st: 6 })
            .andWhere('z.create_time >= :yStart', { yStart })
            .andWhere('z.create_time < :yEndExcl', { yEndExcl })
            .getCount(),
          this.zyyjRepository.count({ where: { status: LessThan(6) } }),
        ]);

        await this.redisService.setValue('dayNumber', JSON.stringify({ gh, ghCount, mz, mzCount, zyyj, zyCount }), secondsRemaining)
        return { response: { response: { gh, mz, zyyj } }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async monthCount() {
    try {
      let monthNumber = await this.redisService.getValue('monthNumber')
      if (monthNumber) {
        return { response: { response: JSON.parse(monthNumber) }, ok: true }

      } else {
        const secondsRemaining = this.secondsUntilTomorrow();
        const currentYear = moment().year();
        const monthsArray: string[] = [];
        for (let month = 0; month < 12; month++) {
          monthsArray.push(moment().year(currentYear).month(month).format('YYYY-MM'));
        }

        const [ghMap, mzMap, zyMap] = await Promise.all([
          this.countByYearMonthGrouped(this.guahaoRepository, currentYear),
          this.countByYearMonthGrouped(this.mzjfRepository, currentYear),
          this.countByYearMonthGrouped(this.zyyjRepository, currentYear),
        ]);

        const orderCount = monthsArray.map((ym) => ({
          gh: ghMap[ym] ?? 0,
          mz: mzMap[ym] ?? 0,
          zyyj: zyMap[ym] ?? 0,
        }));

        await this.redisService.setValue('monthNumber', JSON.stringify(orderCount), secondsRemaining)
        return { response: { response: orderCount }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async monthStatis() {
    try {
      let monthStatis = await this.redisService.getValue('monthStatis')
      if (monthStatis) {
        return { response: { response: JSON.parse(monthStatis) }, ok: true }
      } else {
        const secondsRemaining = this.secondsUntilTomorrow();
        const month = moment().subtract(1, 'months').format('YYYY-MM');
        const monthStart = `${month}-01 00:00:00`;
        const monthEndExcl = moment(month, 'YYYY-MM').add(1, 'month').format('YYYY-MM-DD') + ' 00:00:00';

        const raw = await this.statisticRepository
          .createQueryBuilder('s')
          .select('s.name', 'name')
          .addSelect('COUNT(*)', 'num')
          .where('s.create_time >= :ms', { ms: monthStart })
          .andWhere('s.create_time < :me', { me: monthEndExcl })
          .groupBy('s.name')
          .getRawMany();

        const nameCounts = raw.map((r) => ({ name: r.name, num: Number(r.num) }));
        const payload = { nameCounts, month };
        await this.redisService.setValue('monthStatis', JSON.stringify(payload), secondsRemaining)
        return { response: { response: payload }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async monthPrintStatis() {
    try {
      let monthPrintStatis = await this.redisService.getValue('monthPrintStatis')
      if (monthPrintStatis) {
        return { response: { response: JSON.parse(monthPrintStatis) }, ok: true }
      } else {
        const secondsRemaining = this.secondsUntilTomorrow();
        const currentYear = moment().year();
        const monthsArray: string[] = [];
        for (let month = 0; month < 12; month++) {
          monthsArray.push(moment().year(currentYear).month(month).format('YYYY-MM'));
        }

        const cntMap = await this.countByYearMonthGrouped(this.printStatisticRepository, currentYear);
        const statistic = monthsArray.map((ym) => ({ value: cntMap[ym] ?? 0 }));

        await this.redisService.setValue('monthPrintStatis', JSON.stringify(statistic), secondsRemaining)
        return { response: { response: statistic }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async terminalCount(reqJson) {
    try {
      const redisKey = `${reqJson.startTime}${reqJson.endTime}`;
      let terminalCount = await this.redisService.getValue(redisKey)
      if (terminalCount) {
        return { response: { response: JSON.parse(terminalCount) }, ok: true }
      } else {
        let secondsRemaining = Math.floor((Number(moment().add(1, 'days')) - Number(moment())) / 1000);
        const terminal = await this.terminalRepository.find()
        let list = await Promise.all(terminal.map(async item => {
          const printCount = await this.printStatisticRepository.count({ where: { terminalId: item.id, create_time: Between(reqJson.startTime, reqJson.endTime) } })
          const printFp = await this.printStatisticRepository.count({where:{ terminalId: item.id, create_time: Between(reqJson.startTime, reqJson.endTime),typeName:Like('%发票%')}})
          const printBg = await this.printStatisticRepository.count({where:{ terminalId: item.id, create_time: Between(reqJson.startTime, reqJson.endTime),typeName:Like('%报告%')}})
          const printWd = await this.printStatisticRepository.count({where:{ terminalId: item.id, create_time: Between(reqJson.startTime, reqJson.endTime),typeName:Like('%腕带%')}})
          const statisticCount = await this.statisticRepository.count({ where: { terminalId: item.id, create_time: Between(reqJson.startTime, reqJson.endTime) } })
          const clicks = await this.statisticRepository.find({ where: { terminalId: item.id, create_time: Between(reqJson.startTime, reqJson.endTime) } })
          const nameCounts = clicks.reduce((acc, current) => {
            const existingItem = acc.find(item => item.name === current.name);

            if (existingItem) {
              existingItem.num++;
            } else {
              acc.push({ name: current.name, num: 1 });
            }
            return acc;
          }, []);
          const guahaoCount = await this.guahaoRepository.count({ where: { terminalNo: item.id.toString(), create_time: Between(reqJson.startTime, reqJson.endTime) } })
          const mzjfCount = await this.mzjfRepository.count({ where: { terminalNo: item.id.toString(), create_time: Between(reqJson.startTime, reqJson.endTime) } })
          const zyyjCount = await this.zyyjRepository.count({ where: { terminalNo: item.id.toString(), create_time: Between(reqJson.startTime, reqJson.endTime) } })
          item['printCount'] = printCount
          item['statisticCount'] = statisticCount
          item['nameCounts'] = nameCounts
          item['guahaoCount'] = guahaoCount
          item['mzjfCount'] = mzjfCount
          item['zyyjCount'] = zyyjCount
          item['printFp'] = printFp
          item['printBg'] = printBg
          item['printWd'] = printWd
          return item
        }))

        await this.redisService.setValue(redisKey, JSON.stringify(list), secondsRemaining)
        return { response: { response: list }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


}
