import { pbkdf2Sync } from 'crypto';
import * as dotenv from 'dotenv';
import * as moment from 'moment';
import * as svgCaptcha from 'svg-captcha';
import {
  MoreThanOrEqual,
  Repository,
} from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Auth } from '../auth/entities/auth.entity';
import { JwtauthService } from '../../jwtauth/jwtauth.service';
import { RedisService } from '../../redis/redis.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { apiAuthDecrypt } from 'src/util/cryptoJs';

dotenv.config({ path: ".key" })


@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User, 'zzj') private readonly UserRepository: Repository<User>,
    @InjectRepository(Auth, 'zzj') private readonly authRepository: Repository<Auth>,

    private readonly jwtautoService: JwtauthService,
    private readonly redisService: RedisService,
  ) { }

  async encrypt(password: string) {
    return pbkdf2Sync(password, "7cfdd5f489b782f10cc269e3c08d59ae", 1000, 64, 'sha512').toString('hex');
  }

  async create(createUserDto: CreateUserDto) {
    try {
      let user = await this.UserRepository.findOne({ where: { userName: createUserDto.userName } })
      if (user) {
        return { response: { response: '账号已存在' }, ok: false }
      } else {
        const users = new User()
        users.userName = createUserDto.userName
        users.nickName = createUserDto.nickName
        users.password = await this.encrypt(createUserDto.password)
        users.phone = createUserDto.phone
        users.department = createUserDto.department
        users.roleId = createUserDto.roleId
        users.sex = createUserDto.sex
        let role = await this.authRepository.findOne({ where: { id: createUserDto.roleId } })
        users.level = role.level
        await this.UserRepository.save(users)
        return { response: { response: '操作成功' }, ok: true };
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }

  }

  async login(reqJson, realIp) {
    try {
      if (reqJson.code == await this.redisService.getValue(reqJson.keyCode)) {
        let userpassword = await (await this.UserRepository.findOne({ where: { userName: reqJson.userName }, select: ['password'] })).password
        if (userpassword) {
          if (await this.encrypt(reqJson.password) == userpassword) {
            let user = await this.UserRepository.findOne({ where: { userName: reqJson.userName }, select: ["id", "userName", "nickName", "department", "phone", "sex", "level", "avatar", "roleId"] })
            const auth = await this.authRepository.findOne({ where: { id: user.roleId } })
            const token = await this.jwtautoService.generateAccessToken({ userId: user.id, userName: user.userName, level: auth.level })
            return { response: { response: { user: { ...user, authName: auth.name, ip: realIp, dateTime: moment().format("YYYY-MM-DD HH:mm:ss") }, token: token } }, ok: true }
          } else {
            return { response: { response: '账号密码错误' }, ok: false }
          }
        } else {
          return { response: { response: '账号密码错误' }, ok: false }
        }
      } else {
        return { response: { response: '验证码错误' }, ok: false }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async getCode(keyCode) {
    try {
      const captcha = svgCaptcha.createMathExpr(
        {
          noise: 1,
          color: true,
          height: 30,
          fontSize: 40,
          background: '#ffffff',
          mathMin: 0,
          mathMax: 20,
          mathOperator: "+/-",
        }
      );
      this.redisService.setValue(keyCode, captcha.text, 120)
      return { response: { response: captcha.data }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }

  }

  async findAll(reqJson) {
    try {
      const user = await this.UserRepository.find({ where: { level: MoreThanOrEqual(reqJson.level) }, select: ["id", "userName", "nickName", "department", "phone", "level", "roleId"] })
      let list = await Promise.all(user.map(async item => {
        const authName = (await this.authRepository.findOne({ where: { id: item.roleId } })).name
        item['authName'] = authName
        return item
      }))
      return { response: { response: list }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOne(reqJosn) {
    try {
      let user = await this.UserRepository.findOne({ where: { id: reqJosn.id }, select: ["id", "userName", "nickName", "department", "phone", "sex", "avatar", "openid"] })
      user.openid = user.openid ? user.openid.replace(user.openid, '*****') : null
      return { response: { response: user }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async update(reqJson) {
    try {
      await this.UserRepository.update(reqJson.id, { nickName: reqJson.nickName, department: reqJson.department, phone: reqJson.phone, sex: reqJson.sex, avatar: reqJson.avatar })
      return { response: { response: "操作成功" }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async remove(reqJson) {
    try {
      const user = await this.UserRepository.findOne({ where: { nickName: reqJson.nickName } })
      if (user.id == reqJson.id) {

        return { response: { response: "不能删除自己" }, ok: false }
      } else {
        await this.UserRepository.delete(reqJson.id)
        return { response: { response: "操作成功" }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async updatePassword(reqJson) {
    try {
      const user = await this.UserRepository.findOne({ where: { id: reqJson.id } })
      if (await this.encrypt(reqJson.oldPassword) == user.password) {
        user.password = await this.encrypt(reqJson.newPassword)
        await this.UserRepository.save(user)
        return { response: { response: "操作成功" }, ok: true }
      } else {
        return { response: { response: '账号密码错误' }, ok: false }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async signOut(reqJson) {
    try {
      this.redisService.deleteValue(reqJson.userName)
      return { response: { response: '' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async findApiAuth(reqJson) {
    try {
      const apiAuth = await this.redisService.getValue('apiAuth')
      if (apiAuth) {
        const apiAuthJson = apiAuthDecrypt(apiAuth)
        const now = new Date().getTime()
        const expiryTime = new Date(apiAuthJson.date).getTime()
        const fifteenDaysMs = 15 * 24 * 60 * 60 * 1000
        if (expiryTime > now) {
          const remainingMs = expiryTime - now
          if (remainingMs < fifteenDaysMs) {
            return { response: { response: `接口权限即将在 ${apiAuthJson.date} 过期`  }, ok: true }
          }
          return { response: { response: '' }, ok: false }
        }
      } else {
        return { response: { response: `接口权限过期` }, ok: true }

      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
}
