import { Injectable, Inject } from '@nestjs/common';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService {

  constructor(@InjectRedis() private readonly redisClient: Redis,) { }

  async setValue(key: string, value: string, expirationInSeconds?: number) {
    if (expirationInSeconds) {
      this.redisClient.set(key, value, 'EX', expirationInSeconds);
    } else {
      this.redisClient.set(key, value);
    }

  }

  async getValue(key: string) {
    return this.redisClient.get(key);
  }

  async deleteValue(key: string) {
    this.redisClient.del(key);
  }
}