import { Injectable } from '@nestjs/common';
import { CreateConfigDto } from './dto/create-config.dto';
import { UpdateConfigDto } from './dto/update-config.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Config } from './entities/config.entity';
import { Config_Page_Menu } from './entities/conifg-page-menu';
import { CreateConfigPageMenuDto } from './dto/create-config-page-menu.dto';
import { Banner } from './entities/banner.entity';

@Injectable()
export class ConfigService {

  constructor(
    @InjectRepository(Config, 'zzj') private readonly configRepository: Repository<Config>,
    @InjectRepository(Banner, 'zzj') private readonly bannerRepository: Repository<Banner>,
    @InjectRepository(Config_Page_Menu, 'zzj') private readonly configPageMenuRepository: Repository<Config_Page_Menu>,
  ) { }

  async create(createConfigDto: CreateConfigDto) {
    try {
      const config = new Config()
      config.code = createConfigDto.code
      config.name = createConfigDto.name
      config.value = createConfigDto.value
      config.sort = createConfigDto.sort
      await this.configRepository.save(config)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async find() {
    try {
      const config = await this.configRepository.find({ order: { sort: "ASC" } })
      return { response: { response: config }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }



  async update(reqJson) {
    try {
      await this.configRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }

    }
  }

  async remove(reqJson) {
    try {
      await this.configRepository.delete(reqJson.id)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async createPageMenu(reqJson: CreateConfigPageMenuDto) {
    try {
      const pageMenu = new Config_Page_Menu()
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
      pageMenu.steps = reqJson.steps
      pageMenu.business = reqJson.business
      pageMenu.isLogin = reqJson.isLogin
      pageMenu.device = reqJson.device
      pageMenu.isSignup = reqJson.isSignup
      pageMenu.parent = null
      if (reqJson.parent) {
        pageMenu.parent = await this.configPageMenuRepository.findOne({ where: { id: reqJson.parent } })
      }
      await this.configPageMenuRepository.save(pageMenu)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async findPageMenu(reqJson) {
    try {
      const query = {}
      if (reqJson.type) {
        query['type'] = reqJson.type
      }
      const pageMenu = await this.configPageMenuRepository.find({ where: query, order: { sort: "ASC" }, relations: ['children'], loadRelationIds: true  })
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

  async findOnePageMenu(reqJson) {
    try {
      
      const pageMenu = await this.configPageMenuRepository.findOne({ where: {id:reqJson.id} })

      return { response: { response: pageMenu }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async updatePageMenu(reqJson) {
    try {
      await this.configPageMenuRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removePageMenu(reqJson) {
    try {
      await this.configPageMenuRepository.delete(reqJson.id)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }



  async createBanner(createBannerDto) {
    try {
      const banner = new Banner()
      banner.type = createBannerDto.type
      banner.url = createBannerDto.url
      banner.time = createBannerDto.time
      banner.sort = createBannerDto.sort
      banner.disabled = createBannerDto.disabled ? true : false
      await this.bannerRepository.save(banner)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findBanner() {
    try {
      const banners = await this.bannerRepository.find()
      return { response: { response: banners }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }



  async updateBanner(reqJson) {
    try {
      await this.bannerRepository.save(reqJson)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removeBanner(id: number) {
    try {
      await this.bannerRepository.delete(id)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

}
