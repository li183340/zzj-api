import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campus } from 'src/yunwei/hospital/campus/entities/campus.entity';
import { Dept } from 'src/yunwei/hospital/deptclass/entities/dept.entity';
import { Deptclass } from 'src/yunwei/hospital/deptclass/entities/deptclass.entity';
import { BodyPart } from 'src/yunwei/hospital/guidance/entities/body-part.entity';
import { BodyPartDept } from 'src/yunwei/hospital/guidance/entities/body-part-dept.entity';
import { Terminal_Page_Menu } from 'src/yunwei/zzj/terminal/entities/terminal_pageMenu.entity';
import { Doctor } from 'src/yunwei/hospital/doctors/entities/doctor.entity';
import { Terminal_banner } from 'src/yunwei/zzj/terminal/entities/terminal_banner.entity';
import { Hosdes } from 'src/yunwei/hospital/hosdes/entities/hosdes.entity';
import { ImgAndText } from 'src/yunwei/hospital/imgandtext/entities/imgandtext.entity';
import { Message } from 'src/yunwei/hospital/message/entities/message.entity';
import { City } from 'src/yunwei/hospital/city/entities/city.entity';
import { Terminal_config } from 'src/yunwei/zzj/terminal/entities/terminal_config.entity';
import { PrintStatistic } from 'src/yunwei/statistics/entities/print-statistic.entity';
import { Statistic } from 'src/yunwei/statistics/entities/statistic.entity';
import { createHash } from 'crypto';
import * as moment from 'moment';
@Injectable()
export class HospitalService {
  constructor(
    @InjectRepository(Campus, 'zzj')
    private readonly campusRepository: Repository<Campus>,
    @InjectRepository(Dept, 'zzj')
    private readonly deptRepository: Repository<Dept>,
    @InjectRepository(Deptclass, 'zzj')
    private readonly deptclassRepository: Repository<Deptclass>,
    @InjectRepository(BodyPart, 'zzj')
    private readonly bodyPartRepository: Repository<BodyPart>,
    @InjectRepository(BodyPartDept, 'zzj')
    private readonly bodyPartDeptRepository: Repository<BodyPartDept>,
    @InjectRepository(Terminal_Page_Menu, 'zzj')
    private readonly terminalPageMenuRepository: Repository<Terminal_Page_Menu>,
    @InjectRepository(Doctor, 'zzj')
    private readonly doctorRepository: Repository<Doctor>,
    @InjectRepository(Terminal_banner, 'zzj')
    private readonly terminalBannerRepository: Repository<Terminal_banner>,
    @InjectRepository(Hosdes, 'zzj')
    private readonly hosdesRepository: Repository<Hosdes>,
    @InjectRepository(ImgAndText, 'zzj')
    private readonly imgAndTextRepository: Repository<ImgAndText>,
    @InjectRepository(Message, 'zzj')
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(City, 'zzj')
    private readonly cityRepository: Repository<City>,
    @InjectRepository(Terminal_config, 'zzj')
    private readonly terminalConfigRepository: Repository<Terminal_config>,
    @InjectRepository(PrintStatistic, 'zzj')
    private readonly printStatisticRepository: Repository<PrintStatistic>,
    @InjectRepository(Statistic, 'zzj')
    private readonly statisticRepository: Repository<Statistic>,
  ) { }

  /** 按内容生成稳定哈希：同内容同哈希 */
  private buildContentHash(seed: string): string {
    return createHash('sha256')
      .update(seed)
      .digest('hex');
  }


  async findTerminalConfig(reqJson) {
    try {
      const config = await this.terminalConfigRepository.findOne({ where: { terminalId: reqJson.terminalId } });
      const banner = await this.terminalBannerRepository.find({ where: { terminalId: reqJson.terminalId } });
      const message = await this.messageRepository.find({ where: { status: true } });
      return { response: { response: { config, banner, message } }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findTerminalPageMenu(reqJson) {
    try {
      const querys = { terminalId: reqJson.terminalId, type: reqJson.type, disabled: reqJson.disabled }

      if (reqJson.isSignup) {
        querys['isSignup'] = reqJson.isSignup
      }

      const list = await this.terminalPageMenuRepository.find({ where: querys, order: { sort: 'ASC' } });
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findCampus() {
    try {
      const list = await this.campusRepository.find({
        where: { status: true },
      });
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findTerminalBanner(reqJson) {
    try {
      const list = await this.terminalBannerRepository.find({ where: { terminalId: reqJson.terminalId, disabled: true }, order: { sort: 'ASC' } });
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findDeptClass(req: { campusId: number }) {
    try {
      const list = await this.deptclassRepository.find({
        where: { campusId: req.campusId },
        order: { sort: 'ASC' },
        relations: ['children'],
        loadRelationIds: true,
      });
      const tree = this.convertToTree(list);
      return { response: { response: tree }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findDept(req: { campusId?: number | null; classId?: number | null; pinyin?: string | null }) {
    try {

      const dept = await this.deptRepository.find({where:[{status: true,campusId: req.campusId,classId: req.classId}],order: { sort: "ASC" }})
        
      return { response: { response: dept }, ok: true }
     
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findDoctor(reqJson) {
    try {
      const list = await this.doctorRepository.find({ where: { doctorCode: reqJson.doctorCode } });
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findHosdes(reqJson) {
    try {
      const list = await this.hosdesRepository.find({ order: { id: 'DESC' } });
      return { response: { response: list[0] }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findImgAndText(reqJson) {
    try {
      const list = await this.imgAndTextRepository.find({ order: { id: 'DESC' } });
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findMessage(reqJson) {
    try {
      const list = await this.messageRepository.find({ where: { status: true } });
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findCity(reqJson: { code?: string | null }) {
    try {
      const all = await this.cityRepository.find();
      const rows =
        reqJson?.code != null && String(reqJson.code).trim() !== ''
          ? this.collectCitySubtree(all, String(reqJson.code).trim())
          : all;
      const tree = this.buildCityTreeByParentCode(rows);
      return { response: { response: tree }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async statisticClickCreate(reqJson) {
    try {
      const statistic = new Statistic();
      statistic.name = reqJson.name;
      statistic.terminalId = reqJson.terminalId;
      statistic.create_time = moment().format('YYYY-MM-DD HH:mm:ss');
      await this.statisticRepository.save(statistic);
      return { response: { response: "操作成功" }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async printStatisticCreate(reqJson) {
    try {
      const printStatistic = new PrintStatistic();
      printStatistic.name = reqJson.name;
      printStatistic.terminalId = reqJson.terminalId;
      printStatistic.type = reqJson.type;
      printStatistic.typeName = reqJson.typeName;
      printStatistic.contentHash = this.buildContentHash(String(reqJson.name).trim());
      await this.printStatisticRepository.save(printStatistic);
      return { response: { response: "操作成功" }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async printStatisticFind(reqJson) {
    try {
      const contentHash = this.buildContentHash(String(reqJson.name).trim());
      const printStatistic = await this.printStatisticRepository.find({ where: { contentHash: contentHash } });
      return { response: { response: printStatistic }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  /** 自 rootCode 起向下收集整棵子树（含根节点） */
  private collectCitySubtree(all: City[], rootCode: string): City[] {
    const childrenByParent = new Map<string, City[]>();
    for (const c of all) {
      const pc = c.parent_code;
      if (pc == null || String(pc).trim() === '') continue;
      const key = String(pc).trim();
      if (!childrenByParent.has(key)) childrenByParent.set(key, []);
      childrenByParent.get(key)!.push(c);
    }
    const codes = new Set<string>();
    const queue = [rootCode.trim()];
    while (queue.length) {
      const code = queue.shift()!;
      if (codes.has(code)) continue;
      if (!all.some((c) => c.code === code)) continue;
      codes.add(code);
      for (const child of childrenByParent.get(code) ?? []) {
        queue.push(child.code);
      }
    }
    return all.filter((c) => codes.has(c.code));
  }

  /** parent_code -> code 组装为 children 树；父级不在集合内则视为根 */
  private buildCityTreeByParentCode(rows: City[]): any[] {
    const codeSet = new Set(rows.map((r) => r.code));
    const nodeMap = new Map<string, any>();
    for (const c of rows) {
      nodeMap.set(c.code, { ...c, children: [] as any[] });
    }
    const roots: any[] = [];
    for (const c of rows) {
      const node = nodeMap.get(c.code)!;
      const pc = c.parent_code;
      const parentKey =
        pc != null && String(pc).trim() !== '' ? String(pc).trim() : '';
      if (parentKey && codeSet.has(parentKey) && nodeMap.has(parentKey)) {
        nodeMap.get(parentKey)!.children.push(node);
      } else {
        roots.push(node);
      }
    }
    const sortFn = (a: any, b: any) =>
      a.type !== b.type ? a.type - b.type : a.id - b.id;
    const walk = (n: any) => {
      n.children.sort(sortFn);
      n.children.forEach(walk);
    };
    roots.sort(sortFn);
    roots.forEach(walk);
    return roots;
  }



  /** 智能导诊：按院区获取人体部位列表（campusId 可选，不传则仅返回通用配置；传则返回该院区+通用） */
  async findGuidanceBodyParts(req: { campusId?: number | null; gender?: string }) {
    try {
      const qb = this.bodyPartRepository
        .createQueryBuilder('p')
        .where('p.status = :status', { status: true });
      if (req.campusId != null) {
        qb.andWhere('(p.campusId = :campusId OR p.campusId IS NULL)', { campusId: req.campusId });
      } else {
        qb.andWhere('p.campusId IS NULL');
      }
      if (req.gender === 'male' || req.gender === 'female') {
        qb.andWhere('(p.gender = :gender OR p.gender = :common)', {
          gender: req.gender,
          common: 'common',
        });
      }
      const list = await qb.orderBy('p.sort', 'ASC').addOrderBy('p.id', 'ASC').getMany();
      return { response: { response: list }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  /** 智能导诊：按部位标识查询推荐挂号科室（campusId 可选；可传 gender 优先匹配该性别配置） */
  async findDeptsByBodyPart(req: { campusId?: number | null; partKey: string; gender?: string }) {
    try {
      const qb = this.bodyPartRepository
        .createQueryBuilder('p')
        .where('p.partKey = :partKey', { partKey: req.partKey })
        .andWhere('p.status = :status', { status: true });
      if (req.campusId != null) {
        qb.andWhere('(p.campusId = :campusId OR p.campusId IS NULL)', { campusId: req.campusId });
      } else {
        qb.andWhere('p.campusId IS NULL');
      }
      if (req.gender === 'male' || req.gender === 'female') {
        qb.andWhere('(p.gender = :gender OR p.gender = :common)', {
          gender: req.gender,
          common: 'common',
        });
      }
      const parts = await qb.orderBy('p.sort', 'ASC').addOrderBy('p.id', 'ASC').getMany();
      const part = parts.length
        ? parts.find((p: any) => p.gender === req.gender) || parts[0]
        : null;
      if (!part) {
        return { response: { response: [] }, ok: true };
      }
      const links = await this.bodyPartDeptRepository.find({
        where: { bodyPartId: part.id },
        order: { sort: 'ASC' },
        relations: ['dept'],
      });
      const depts = links
        .map((l) => l.dept)
        .filter(Boolean)
        .filter((d: any) => d.status);
      return { response: { response: depts }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  private convertToTree(menuData: any[]) {
    const menuMap: Record<number, any> = {};
    menuData.forEach((menu) => {
      menu.children = [];
      menuMap[menu.id] = menu;
    });
    const tree: any[] = [];
    menuData.forEach((menu) => {
      const parentId = (menu as any).parentId ?? menu.parent?.id ?? menu.parent;
      if (parentId != null && menuMap[parentId]) {
        menuMap[parentId].children.push(menu);
      } else {
        tree.push(menu);
      }
    });
    function buildTree(parent: any) {
      if (menuMap[parent.id]?.children?.length) {
        parent.children = menuMap[parent.id].children;
        parent.children.forEach((child: any) => buildTree(child));
      }
    }
    tree.forEach((root) => buildTree(root));
    return tree;
  }
}
