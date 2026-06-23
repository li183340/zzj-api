import { Controller, Post, HttpCode, UseGuards, UseInterceptors, SetMetadata } from '@nestjs/common';
import { OrderService } from './order.service';
import { YunweiInterceptor } from 'src/util/yunwei.interceptor';
import { GuardGuard } from '../../jwtauth/guard/guard.guard';
import { YunweiReqJson } from 'src/util/yunwei.decrypto';

@Controller('order')
@UseGuards(GuardGuard)
@UseInterceptors(YunweiInterceptor)
export class OrderController {
  constructor(private readonly orderService: OrderService) { }


  @Post("guahao")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findguahao(@YunweiReqJson() reqJson) {
    return await this.orderService.findguahao(reqJson);
  }

  @Post("findguahaoyb")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findguahaoyb(@YunweiReqJson() reqJson) {
    return await this.orderService.findguahaoyb(reqJson);
  }


  @Post("mzjf")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findmzjf(@YunweiReqJson() reqJson) {
    return await this.orderService.findmzjf(reqJson);
  }

  @Post("findmzjfyb")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findmzjfyb(@YunweiReqJson() reqJson) {
    return await this.orderService.findmzjfyb(reqJson);
  }

  @Post("zyyj")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findzyyj(@YunweiReqJson() reqJson) {
    return await this.orderService.findzyyj(reqJson);
  }

  @Post("cyjs")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findcyjs(@YunweiReqJson() reqJson) {
    return await this.orderService.findcyjs(reqJson);
  }

  @Post("findcyjsyb")
  @HttpCode(200)
  @SetMetadata('level', 3)
  async findcyjsyb(@YunweiReqJson() reqJson) {
    return await this.orderService.findcyjsyb(reqJson);
  }

  @Post('queryOrder')
  @HttpCode(200)
  @SetMetadata('level', 3)
  async queryOrder(@YunweiReqJson() reqJson) {
    return await this.orderService.queryOrder(reqJson)
  }

  // @Post('queryRefund')
  // @HttpCode(200)
  // @SetMetadata('level', 3)
  // async queryRefund(@YunweiReqJson() reqJson) {
  //   return await this.orderService.queryRefund(reqJson)
  // }

  @Post('refund')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async refund(@YunweiReqJson() reqJson) {
    return await this.orderService.orderTuikuan(reqJson)
  }

  @Post('refundYb')
  @HttpCode(200)
  @SetMetadata('level', 1)
  async refundYb(@YunweiReqJson() reqJson) {
    return await this.orderService.orderYbTuikuan(reqJson)
  }
}
