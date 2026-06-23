import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadService {

  async updata(filepath, dirName) {
    try {
      return { response: { response: `${dirName}/${filepath[filepath.length - 1]}` }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }
  
}
