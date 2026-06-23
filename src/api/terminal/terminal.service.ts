import { Injectable } from '@nestjs/common';
import { CreateTerminalDto } from './dto/create-terminal.dto';
import { UpdateTerminalDto } from './dto/update-terminal.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Not, Repository } from 'typeorm';
import { Terminal } from './entities/terminal.entity';
import { Version } from 'src/yunwei/zzj/version/entities/version.entity';
import { Config } from 'src/yunwei/zzj/config/entities/config.entity';
import { Terminal_config } from 'src/yunwei/zzj/terminal/entities/terminal_config.entity';
import { Config_Page_Menu } from 'src/yunwei/zzj/config/entities/conifg-page-menu';
import { Terminal_Page_Menu } from 'src/yunwei/zzj/terminal/entities/terminal_pageMenu.entity';
import { Banner } from 'src/yunwei/zzj/config/entities/banner.entity';
import { Terminal_banner } from "src/yunwei/zzj/terminal/entities/terminal_banner.entity"
import { Terminal_log } from './entities/terminal_log.entity';
import { Device } from 'src/yunwei/zzj/device/entities/device.entity';
import { Terminal_close } from 'src/yunwei/zzj/terminal/entities/terminal_close.entity';

@Injectable()
export class TerminalService {

  constructor(
    @InjectRepository(Terminal, 'zzj') private readonly terminalRepository: Repository<Terminal>,
    @InjectRepository(Terminal_log, 'zzj') private readonly TerminalLogPageMenuRepository: Repository<Terminal_log>,
    @InjectRepository(Version, 'zzj') private readonly versionRepository: Repository<Version>,
    @InjectRepository(Config, 'zzj') private readonly configRepository: Repository<Config>,
    @InjectRepository(Banner, 'zzj') private readonly bannerRepository: Repository<Banner>,
    @InjectRepository(Terminal_banner, 'zzj') private readonly terminalBannerRepository: Repository<Terminal_banner>,
    @InjectRepository(Terminal_config, 'zzj') private readonly terminalConfigRepository: Repository<Terminal_config>,
    @InjectRepository(Config_Page_Menu, 'zzj') private readonly configPageMenuRepository: Repository<Config_Page_Menu>,
    @InjectRepository(Terminal_Page_Menu, 'zzj') private readonly terminalPageMenuRepository: Repository<Terminal_Page_Menu>,
    @InjectRepository(Device, 'zzj') private readonly deviceRepository: Repository<Device>,
    @InjectRepository(Terminal_close, 'zzj') private readonly terminalCloseRepository: Repository<Terminal_close>,
  ) { }

  async create(reqJson) {
    try {
      const version = await this.versionRepository.findOne({ where: { status: 0 }, order: { id: 'DESC' } })
      const old = await this.terminalRepository.findOne({ where: { MAC: reqJson.MAC } })
      const config = await this.configRepository.findOne({ where: { code: "TERMINAL_MODEL" }})

      if (old) {
        old.IP = reqJson.IP
        await this.terminalRepository.save(old)
        await this.terminalConfig(old.id)
        return { response: { response: old }, ok: true }
      } else {
        const terminal = new Terminal()
        terminal.IP = reqJson.IP
        terminal.MAC = reqJson.MAC
        terminal.version = version.versions
        terminal.NO = `${config.value}${terminal.IP.split('.')[2]?.padStart(3, '0')}${terminal.IP.split('.')[3]?.padStart(3, '0')}`
        await this.terminalRepository.save(terminal)

        const info = await this.terminalConfig(terminal.id)
        if (info.ok) {
          return { response: { response: terminal }, ok: true }
        } else {
          return info
        }

      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(reqJson) {
    try {
      const terminal = await this.terminalRepository.findOne({ where: { id: reqJson.id }, relations: ['devices'] })
      if (terminal) {
        terminal.IP = reqJson.IP
        await this.terminalRepository.save(terminal)
        await this.terminalConfig(terminal.id)
        return { response: { response: terminal }, ok: true }
      } else {
        return await this.create(reqJson)
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }



  async findTerminalConfig(reqJson) {
    try {
      const terminal_config = await this.terminalConfigRepository.find({ where: { terminalId: reqJson.id } })
      if (terminal_config.length) {
        let obj: any = {}
        await Promise.all(terminal_config.map(item => {
          obj[item.code] = item.value
        }))
        const terminal = await this.terminalRepository.findOne({ where: { id: reqJson.id }, relations: ['devices'] })
        if (terminal.devices.length) {
          await Promise.all(terminal.devices.map(item => {
            obj[`${item.identify}_name`] = item.value
            obj[`${item.identify}_baud`] = item.baud
            obj[`${item.identify}_portcom`] = item.portcom
          }))
          return { response: { response: obj }, ok: true }
        } else {
          let model = terminal_config.find(item => item.code == 'TERMINAL_MODEL').value
          const devices = await this.deviceRepository.find({ where: { model: model } })
          terminal.devices = devices
          await this.terminalRepository.save(terminal)
          await Promise.all(devices.map(item => {
            obj[`${item.identify}_name`] = item.value
            obj[`${item.identify}_baud`] = item.baud
            obj[`${item.identify}_portcom`] = item.portcom
          }))
          return { response: { response: obj }, ok: true }
        }
      } else {
        return { response: { response: "未查询到配置项，请检查后台配置" }, ok: false }
      }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async terminalConfig(terminalId) {
    try {
      const terminal_configs = await this.terminalConfigRepository.findOne({ where: { terminalId: terminalId } })
      if (!terminal_configs) {
        const config = await this.configRepository.find({ where: [{ value: Not("") }, { value: Not(null) }] })
        await Promise.all(config.map(async item => {
          const terminal_config = new Terminal_config()
          terminal_config.code = item.code
          terminal_config.name = item.name
          terminal_config.terminalId = terminalId
          terminal_config.value = item.value
          terminal_config.sort = item.sort

          await this.terminalConfigRepository.save(terminal_config)
        }))
      }

      const terminal_pageMenus = await this.terminalPageMenuRepository.findOne({ where: { terminalId: terminalId } })
      if (!terminal_pageMenus) {
        const configPageMenu = await this.configPageMenuRepository.find({ where: { disabled: true } })
        let configPageMenuChildren = await this.configPageMenuRepository.find({ where: { disabled: true, parent: Not(IsNull()) }, relations: ['parent'] })
        await Promise.all(configPageMenu.map(async item => {
          const terminal_pageMenu = new Terminal_Page_Menu()
          terminal_pageMenu.bgColor = item.bgColor
          terminal_pageMenu.bgImg = item.bgImg
          terminal_pageMenu.disabled = true
          terminal_pageMenu.disabledTime = item.disabledTime
          terminal_pageMenu.enText = item.enText
          terminal_pageMenu.icon = item.icon
          terminal_pageMenu.level = item.level
          terminal_pageMenu.path = item.path
          terminal_pageMenu.sort = item.sort
          terminal_pageMenu.terminalId = terminalId
          terminal_pageMenu.text = item.text
          terminal_pageMenu.type = item.type
          terminal_pageMenu.typeName = item.typeName
          terminal_pageMenu.business = item.business
          terminal_pageMenu.steps = item.steps
          terminal_pageMenu.isLogin = item.isLogin
          terminal_pageMenu.parent = null
          await this.terminalPageMenuRepository.save(terminal_pageMenu)
        }))

        await Promise.all(configPageMenuChildren.map(async item => {
          let config_pageMenu_parent = await this.configPageMenuRepository.findOne({ where: { id: item.parent.id } })
          let terminal_pageMenu = await this.terminalPageMenuRepository.findOne({ where: { terminalId: terminalId, text: item.text } })
          let terminal_pageMenu_parent = await this.terminalPageMenuRepository.findOne({ where: { terminalId: terminalId, text: config_pageMenu_parent.text } })
          await this.terminalPageMenuRepository.update(terminal_pageMenu.id, { parent: terminal_pageMenu_parent })
        }))
      }


      const terminal_banners = await this.terminalBannerRepository.findOne({ where: { terminalId: terminalId } })
      if (!terminal_banners) {
        const banner = await this.bannerRepository.find()
        await Promise.all(banner.map(async item => {
          const terminal_banner = new Terminal_banner()
          terminal_banner.sort = item.sort
          terminal_banner.terminalId = terminalId
          terminal_banner.time = item.time
          terminal_banner.type = item.type
          terminal_banner.url = item.url
          terminal_banner.disabled = item.disabled
          await this.terminalBannerRepository.save(terminal_banner)
        }))
      }

      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }

  async createLog(reqJson) {
    try {
      const log = new Terminal_log()
      log.terminalId = reqJson.terminalId
      log.logs = reqJson.logs
      await this.TerminalLogPageMenuRepository.save(log)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }


  async findclose(reqJson) {
    try {
      const close = await this.terminalCloseRepository.findOne({ where: { terminalId: reqJson.terminalId } })
      return { response: { response: close }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }
}
