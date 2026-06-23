import * as moment from 'moment';
import {
  MoreThanOrEqual,
  Repository,
} from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Auth } from '../auth/entities/auth.entity';
import { CreateMenuDto } from './dto/create-menu.dto';
import { Menu } from './entities/menu.entity';
import { RedisService } from '../../redis/redis.service';
import { Level } from './entities/level.entity';
import { apiAuthDecrypt } from 'src/util/cryptoJs';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu, 'zzj') private readonly menuRepository: Repository<Menu>,
    @InjectRepository(Auth, 'zzj') private readonly authRepository: Repository<Auth>,
    @InjectRepository(Level, 'zzj') private readonly levelRepository: Repository<Level>,
    private readonly redisService: RedisService
  ) { }


  async create(createMenuDto: CreateMenuDto) {
    try {
      let menu = new Menu()
      menu.create_time = moment().format('YYYY-MM-DD HH:mm:ss')
      menu.type = createMenuDto.type
      menu.meta = createMenuDto.meta
      menu.level = createMenuDto.level
      menu.path = createMenuDto.path
      menu.name = createMenuDto.name
      menu.component = createMenuDto.component
      menu.sort = createMenuDto.sort
      menu.parent = null
      if (createMenuDto.parent) {
        menu.parent = await this.menuRepository.findOne({ where: { id: createMenuDto.parent } })
      }
      await this.menuRepository.save(menu)
      return { response: { response: '操作成功' }, ok: true }

    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findAll(reqJson) {
    try {
      const menu = await this.menuRepository.find({ where: { level: MoreThanOrEqual(reqJson.level) }, order: { sort: "ASC" }, relations: ['children'], loadRelationIds: true })

      const treeMenu = await this.convertToTree(menu)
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


  async findOne(id) {
    try {
      const menu = await this.menuRepository.findOne({ where: { id } })
      return { response: { response: menu }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async update(reqJson) {
    try {
      await this.menuRepository.save(reqJson)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(id: number) {
    try {
      const menu = await this.menuRepository.findOne({ where: { id: id }, relations: ['children'], loadRelationIds: true })
      if (menu.children.length > 0) {
        return { response: { response: '操作失败，请先删除子项' }, ok: false }
      } else {
        await this.menuRepository.delete(id)
        return { response: { response: '操作成功' }, ok: true }
      }


    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async setLevel(reqJson) {
    try {
      const levels = new Level()
      levels.levelName = reqJson.levelName
      levels.level = reqJson.level
      await this.levelRepository.save(levels)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async getLevel(reqJson) {
    try {
      const levels = await this.levelRepository.find({ where: { level: MoreThanOrEqual(reqJson.level) } })
      return { response: { response: levels }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removeLevel(reqJson) {
    try {
      let levels = await this.levelRepository.findOne({ where: { id: reqJson.id } })
      
      if(this.redisService.getValue(levels.levelName)){
        this.redisService.deleteValue(levels.levelName)
      }
      await this.levelRepository.delete(reqJson.id)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async removeItemFromTree(tree, targetId) {
    if (!tree) return null;

    // 如果当前节点就是目标节点，返回null表示删除这个节点
    if (tree.id === targetId && tree.children && tree.children.length > 0) {
      return false
    };

    // 如果有子节点，递归处理子节点
    if (tree.children && tree.children.length > 0) {
      tree.children = tree.children
        .map(async child => await this.removeItemFromTree(child, targetId))
        .filter(child => child !== null); // 过滤掉被删除的节点
    }

    return tree;
  }

  async createApiAuth(reqJson) {
    try {
      const date = apiAuthDecrypt(reqJson.apiAuth).date
      const currentTime = new Date();
      const specifiedTime = new Date(date);
      const differenceInMillis = Number(specifiedTime) - Number(currentTime)
      if (differenceInMillis > 0) {
        const differenceInSeconds = Math.floor(differenceInMillis / 1000);
        this.redisService.setValue('apiAuth', reqJson.apiAuth, differenceInSeconds)
        return { response: { response: "操作成功" }, ok: true }
      } else {
        return { response: { response: "操作失败" }, ok: false }
      }
      // 将毫秒转换为秒
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


}
