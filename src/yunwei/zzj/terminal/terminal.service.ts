import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Like, Repository } from 'typeorm';
import { Terminal } from 'src/api/terminal/entities/terminal.entity';
import { Terminal_config } from './entities/terminal_config.entity';
import { Terminal_Page_Menu } from './entities/terminal_pageMenu.entity';
import { Terminal_banner } from './entities/terminal_banner.entity';
import { Device } from '../device/entities/device.entity';
import { Terminal_log } from 'src/api/terminal/entities/terminal_log.entity';
import { Terminal_close } from './entities/terminal_close.entity';
import { Cron } from '@nestjs/schedule';
import * as moment from 'moment';
import uselogs from 'src/util/log'

@Injectable()
export class TerminalService {

  constructor(
    @InjectRepository(Terminal, 'zzj') private readonly terminalRepository: Repository<Terminal>,
    @InjectRepository(Terminal_log, 'zzj') private readonly terminalLogRepository: Repository<Terminal_log>,
    @InjectRepository(Terminal_config, 'zzj') private readonly terminalConfigRepository: Repository<Terminal_config>,
    @InjectRepository(Terminal_Page_Menu, 'zzj') private readonly terminalPageMenuRepository: Repository<Terminal_Page_Menu>,
    @InjectRepository(Terminal_close, 'zzj') private readonly terminalCloseRepository: Repository<Terminal_close>,
    @InjectRepository(Terminal_banner, 'zzj') private readonly terminalBannerRepository: Repository<Terminal_banner>,
    @InjectRepository(Device, 'zzj') private readonly deviceRepository: Repository<Device>,
  ) { }

  async find(reqJson) {
    try {
      const terminal = await this.terminalRepository.find()

      return { response: { response: terminal }, ok: true }


    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(reqJson) {
    try {
      const terminal = await this.terminalRepository.findOne({ where: { id: reqJson.id }, relations: ['devices'] })
      const config = await this.terminalConfigRepository.find({ where: { terminalId: terminal.id }, order: { sort: 'ASC' } })
      return { response: { response: { terminal, config } }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findLogs(reqJson) {
    try {
      const query = {
        terminalId: reqJson.terminalId
      }
      if (reqJson.text != '') {
        query['logs'] = Like(`%${reqJson.text}%`)
      }
      const logs = await this.terminalLogRepository.find({ where: query, order: { create_time: "DESC" }, skip: (reqJson.page - 1) * reqJson.pageSize, take: reqJson.pageSize })
      const total = await this.terminalLogRepository.count({ where: query })
      return { response: { response: { logs, total } }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }

  async findAllLogs(reqJson) {
    try {
      const querys = {
        logs : Like(`%调用银海控件%`),
        create_time:Between(reqJson.startTime,reqJson.endTime)
      }
      const logs = await this.terminalLogRepository.find({ where: querys, skip: (reqJson.page - 1) * reqJson.pageSize, take: reqJson.pageSize })
      const total = await this.terminalLogRepository.count({ where: querys })
      return { response: { response: { logs, total } }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async update(reqJson) {
    try {
      await this.terminalRepository.save(reqJson)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(reqJson) {
    try {
      await this.terminalRepository.delete(reqJson.id)
      return { response: { response: '操作成功' }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async createDevice(reqJson) {
    try {
      const terminal = await this.terminalRepository.findOne({ where: { id: reqJson.id }, relations: ['devices'] })
      terminal.devices = [...terminal.devices, reqJson.device]
      await this.terminalRepository.save(terminal)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removeDevice(reqJson) {
    try {
      const device = await this.deviceRepository.findOne({ where: { id: reqJson.deviceId } });
      await this.terminalRepository.createQueryBuilder().relation(Terminal, 'devices')
        .of(reqJson.terminalId)
        .remove(device);
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }

  async createConfig(reqJson) {
    try {
      const terminal_config = new Terminal_config()
      terminal_config.code = reqJson.code
      terminal_config.name = reqJson.name
      terminal_config.terminalId = reqJson.terminalId
      terminal_config.value = reqJson.value
      terminal_config.sort = reqJson.sort
      await this.terminalConfigRepository.save(terminal_config)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async updateConfig(reqJson) {
    try {
      await this.terminalConfigRepository.save(reqJson)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removeConifig(reqJson) {
    try {
      await this.terminalConfigRepository.delete(reqJson.id)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async createPageMenu(reqJson) {
    try {
      const pageMenu = new Terminal_Page_Menu()
      pageMenu.bgColor = reqJson.bgColor
      pageMenu.bgImg = reqJson.bgImg
      pageMenu.disabled = reqJson.disabled ? true : false
      pageMenu.disabledTime = reqJson.disabledTime
      pageMenu.enText = reqJson.enText
      pageMenu.level = reqJson.level
      pageMenu.path = reqJson.path
      pageMenu.sort = reqJson.sort
      pageMenu.text = reqJson.text
      pageMenu.typeName = reqJson.typeName
      pageMenu.type = reqJson.type
      pageMenu.icon = reqJson.icon
      pageMenu.terminalId = reqJson.terminalId
      pageMenu.steps = reqJson.steps
      pageMenu.business = reqJson.business
      pageMenu.isLogin = reqJson.isLogin
      pageMenu.device = reqJson.device
      pageMenu.isSignup = reqJson.isSignup
      pageMenu.parent = null
      if (reqJson.parent) {
        pageMenu.parent = await this.terminalPageMenuRepository.findOne({ where: { id: reqJson.parent } })
      }
      await this.terminalPageMenuRepository.save(pageMenu)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findPageMenu(reqJson) {
    try {
      const query = { terminalId: reqJson.terminalId }
      if (reqJson.type) {
        query['type'] = reqJson.type
      }
      const pageMenu = await this.terminalPageMenuRepository.find({ where: query, order: { sort: "ASC" }, relations: ['children'], loadRelationIds: true })
      const treeMenu = await this.convertToTree(pageMenu.sort((a, b) => Number(a.type) - Number(b.type)))
      return { response: { response: treeMenu }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async convertToTree(menuData) {
    // 创建一个映射，将每个菜单项的ID作为键，菜单项本身作为值
    // 创建一个映射，将每个菜单项的ID作为键，菜单项本身作为值
    let menuMap = {};
    menuData.forEach(menu => {
      menu.children = []; // 初始化children数组
      menuMap[menu.id] = menu;
    });

    let tree = [];

    // 将每个菜单项放入对应的父菜单的children数组中
    menuData.forEach(menu => {
      if (menu.parent !== null && menuMap[menu.parent]) {
        menuMap[menu.parent].children.push(menu);
      } else {
        // 如果没有父菜单，直接放入根节点
        tree.push(menu);
      }
    });

    // 递归函数，用于处理子菜单的子菜单
    function buildTree(parent) {
      if (menuMap[parent.id] && menuMap[parent.id].children) {
        parent.children = menuMap[parent.id].children;
        parent.children.forEach(child => {
          buildTree(child);
        });
      }
    }

    // 对每个根节点调用递归函数
    tree.forEach(root => {
      buildTree(root);
    });

    return tree;
  }
  async updatePageMenu(reqJson) {
    try {
      await this.terminalPageMenuRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removePageMenu(reqJson) {
    try {
      await this.terminalPageMenuRepository.delete(reqJson.id)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async createBanner(createBannerDto) {
    try {
      const banner = new Terminal_banner()
      banner.type = createBannerDto.type
      banner.url = createBannerDto.url
      banner.time = createBannerDto.time
      banner.sort = createBannerDto.sort
      banner.terminalId = createBannerDto.terminalId
      banner.disabled = createBannerDto.disabled ? true : false
      await this.terminalBannerRepository.save(banner)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findBanner(reqJson) {
    try {
      const banners = await this.terminalBannerRepository.find({ where: { terminalId: reqJson.terminalId } })
      return { response: { response: banners }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async updateBanner(reqJson) {
    try {
      await this.terminalBannerRepository.save(reqJson)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removeBanner(reqJson) {
    try {

      await this.terminalBannerRepository.delete(reqJson.id)
      return { response: { response: '操作成功' }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findclose(reqJson) {
    try {
      const close = await this.terminalCloseRepository.findOne({ where: { terminalId: reqJson.terminalId } })
      return { response: { response: close }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
  async updateclose(reqJson) {
    try {
      await this.terminalCloseRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  @Cron('0 0 1 * * *')
  async clearlog() {
    try {
      // 计算7天前当天的开始和结束时间
      const sevenDaysAgoStart = moment().subtract(7, 'days').startOf('day').toDate();
      const sevenDaysAgoEnd = moment().subtract(7, 'days').endOf('day').toDate();
      // 只删除7天前当天的数据
      const result = await this.terminalLogRepository.delete({
        create_time: Between(sevenDaysAgoStart, sevenDaysAgoEnd)
      });
      uselogs.uselogsdefault('定时清理日志', `删除${result.affected}条7天前的日志记录`);
    } catch (err) {
      uselogs.uselogserror('定时清理日志err:', err.toString());
    }
  }
}
