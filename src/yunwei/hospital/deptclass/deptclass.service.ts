import { In, Repository } from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateDeptclassDto } from './dto/create-deptclass.dto';
import { Dept } from './entities/dept.entity';
import { Deptclass } from './entities/deptclass.entity';
import { HisService } from 'src/api/his/his.service';
import { Cron } from '@nestjs/schedule';
import { Campus } from '../campus/entities/campus.entity';
import { apiDecrypt, apiEncryption } from 'src/util/cryptoJs';
import { axiosPost } from 'src/util/request';
import * as moment from 'moment';
import uselogs from 'src/util/log'

const X2JS = require('x2js')

@Injectable()
export class DeptclassService {
  constructor(
    @InjectRepository(Deptclass, 'zzj') private readonly deptclassRepository: Repository<Deptclass>,
    @InjectRepository(Dept, 'zzj') private readonly deptRepository: Repository<Dept>,
    @InjectRepository(Campus, 'zzj') private readonly campusRepository: Repository<Campus>,
    private readonly hisService: HisService

  ) { }


  async create(createDeptclassDto: CreateDeptclassDto) {
    try {
      const deptclass = new Deptclass()
      deptclass.className = createDeptclassDto.className
      deptclass.sort = createDeptclassDto.sort
      deptclass.status = createDeptclassDto.status
      deptclass.campusId = createDeptclassDto.campusId
      if (createDeptclassDto.parent) {
        deptclass.parent = await this.deptclassRepository.findOne({ where: { id: createDeptclassDto.parent } })
      }
      await this.deptclassRepository.save(deptclass)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findAll(reqJson) {
    try {
      const deptClass = await this.deptclassRepository.find({ where: {  campusId: reqJson.campusId }, order: { sort: 'ASC' }, relations: ['children'], loadRelationIds: true })
      const tree = await this.convertToTree(deptClass)
      return { response: { response: tree }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(reqJson) {
    try {
      const deptclass = await this.deptclassRepository.findOne(reqJson.id)
      return { response: { response: deptclass }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      await this.deptclassRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async delClass(reqJson) {
    try {
      const deptClass = await this.deptclassRepository.findOne({ where: { id: reqJson.id }, relations: ['children'], loadRelationIds: true })
      if (deptClass.children.length > 0) {
        return { response: { response: '操作失败，请先删除子项' }, ok: false }
      } else {
        let dept = await this.deptRepository.find({ where: { classId: reqJson.id } })
        if (dept.length) {
          return { response: { response: "已分配科室，无法删除" }, ok: false }
        } else {
          await this.deptclassRepository.delete(reqJson.id)
          return { response: { response: "操作成功" }, ok: true }
        }
      }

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

  //   function buildTree(items) {
  //     const itemMap = {};
  //     const tree = [];

  //     // 首先将所有项存入映射表，用id作为键
  //     items.forEach(item => {
  //         itemMap[item.id] = { ...item, children: [] };
  //     });

  //     // 遍历所有项，将它们放入父项的children数组中
  //     items.forEach(item => {
  //         if (item.parentId !== null && itemMap[item.parentId]) {
  //             itemMap[item.parentId].children.push(itemMap[item.id]);
  //         } else if (item.parentId === null) {
  //             tree.push(itemMap[item.id]);
  //         }
  //     });

  //     return tree;
  // }

  async getHisDept(reqJson) {
    try {
      let params = {
        serviceId: "querySectionInformationA",
        operId: "f097",
        data: {
          isReg: "0",
          startingDate: moment().add(1, 'days').format("YYYY-MM-DD"),
          closingDate: moment().add(7, "days").format("YYYY-MM-DD"),
        },
      }
      let hisresponse:any = await this.hisService.his(params)
      if (hisresponse.ok) {
        let list = hisresponse.response.data
        await Promise.all(list.map(async item => {
          const deptOld = await this.deptRepository.findOne({ where: { deptCode: item.specialty } })
          if (!deptOld) {
            const depts = new Dept()
            depts.campusId = reqJson.campusId
            depts.sort = 0
            depts.status = true
            depts.deptName = item.specialty
            depts.deptCode = item.specialty
            depts.deptAddress = ''
            await this.deptRepository.save(depts)
          }else{
            deptOld.deptName = item.specialty
            deptOld.deptCode = item.specialty
            deptOld.deptAddress = ''
            await this.deptRepository.save(deptOld)
          }
        }))
        return { response: { response: '操作成功' }, ok: true }
      } else {
        return { response: { response: hisresponse.response }, ok: false }
      }


      //请求his
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findAllDept(reqJson) {
    try {
      const querys = {}
      if (reqJson.campusId) {
        querys['campusId'] = reqJson.campusId
      }
      if (reqJson.classId) {
        querys['classId'] = reqJson.classId
      }
      if (reqJson.status) {
        querys['status'] = reqJson.status
      }
      const dept = await this.deptRepository.find({ where: querys, order: { sort: "ASC" } })
      return { response: { response: dept }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findclassAndDept(reqJson) {
    try {
      const dept = await this.deptRepository.find({where: {status: true,campusId: reqJson.campusId,classId: reqJson.classId}})
        
      return { response: { response: dept }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async updateDept(reqJson) {
    try {
      await this.deptRepository.save(reqJson)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async delDept(reqJosn) {
    try {
      await this.deptRepository.delete(reqJosn.id)
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
