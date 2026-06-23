import { Injectable } from '@nestjs/common';
import { WebSocketServer, WebSocketGateway } from '@nestjs/websockets';
import { Server } from 'ws';
import { apiEncryption, apiDecrypt } from 'src/util/cryptoJs';
import uselogs from 'src/util/log'
@Injectable()
export class SocketsService {
  @WebSocketServer() server: Server;
  private clients: Map<string, any> = new Map(); // 用于存储客户端及其标识符
  constructor(
  ) {
    this.server = new Server({ port: 8100 });
    this.server.on('connection', this.handleConnection.bind(this));
  }

  handleConnection(client: any) {

    client.on('message', async (message: string) => {
      try {
        
        const payload = JSON.parse(message);
        if (!payload.event) {
          client.on('close', () => {
            // 从集合中移除断开的客户端
            for (const [id, storedClient] of this.clients.entries()) {
              if (storedClient === client) {
                this.clients.delete(id);
                break;
              }
            }
          });
          return;
        }
        switch (payload.event) {
          case 'register':
            // 注册客户端，使用唯一标识符
              this.clients.set(payload.clientId, client);
              client.send(JSON.stringify({ response: {type:'register',data:'注册成功'}, code: 0, msg: '成功' }));
            break;
          case 'message':
            // 向特定客户端发送消息
            this.sendMessageToClient(payload.targetId.toString(), payload.message, client);
            break;
          case 'heart':
            // 向特定客户端发送消息
            client.send(JSON.stringify({ response: {type:'heart',data:'心跳检测通过'}, code: 0, msg: '成功' }));
            break;
          default:

        }
      } catch (error) {
        uselogs.uselogsdefault('websocket连接错误：', error)
      }
    });

    client.on('close', () => {
      // 从集合中移除断开的客户端
      for (const [id, storedClient] of this.clients.entries()) {
        if (storedClient === client) {
          this.clients.delete(id);
          break;
        }
      }
    });
  }

  sendMessageToClient(targetId: string, message: any, client) {
    const targetClient = this.clients.get(targetId);
    if (targetClient && targetClient.readyState === targetClient.OPEN) {
      targetClient.send(JSON.stringify({ response: message, code: 0, msg: '成功' }));
      client.send(JSON.stringify({ response: {responseType:message.type,data:'发送成功'}, code: 0, msg: '成功' }))
    } else {
      client.send(JSON.stringify({ response: {responseType:message.type,data:'发送失败'}, code: -1, msg: '失败' }))
    }
  }



}




