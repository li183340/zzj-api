import { Repository } from 'typeorm';
import { CreateQuestionDto, Options } from './dto/create-question.dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Question } from './entities/question.entity';
import { QuestionOption } from './entities/questionOption.entity';
import { Answer } from './entities/answer.entity';
@Injectable()
export class QuestionService {

  constructor(
    @InjectRepository(Question, 'zzj') private readonly questionRepository: Repository<Question>,
    @InjectRepository(QuestionOption, 'zzj') private readonly questionOptionRepository: Repository<QuestionOption>,
    @InjectRepository(Answer, 'zzj') private readonly answerRepository: Repository<Answer>
  ) { }

  async createQuestion(reqJson) {
    try {
      const question = new Question()
      question.serial = reqJson.serial //序号
      question.type = reqJson.type //选择或问答
      
      question.problem = reqJson.problem
      question.disuse = true
     
      if(reqJson.type==0){
        question.Multiple = reqJson.Multiple //是否多选
        
        question.option = await this.questionOptionRepository.save(reqJson.option)
        await this.questionRepository.save(question)
        
        return { response: { response: '操作成功' }, ok: true }
      }else{
        await this.questionRepository.save(question)
        return { response: { response: '操作成功' }, ok: true }
      }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  

  async findAllQuestion() {
    try {
      const question: any = await this.questionRepository.find({ where: { disuse: true },relations: ["option"],order:{serial:"ASC"} })
      return { response: { response: question }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

  async findOneQuestion(id: number) {
    try {
      let question: any = await this.questionRepository.findOne({ where: { id: id } ,relations: ["option"]})
      return { response: { response: question }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

 

  async delQuestion(id: number) {
    try {
      const question = await this.questionRepository.findOne({where:{id:id}})
      question.disuse = false
      await this.questionRepository.save(question)
      return { response: { response: '操作成功' }, ok: true }
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }


  async findAllAnswer() {
    try {
      const answer = await this.answerRepository.find()
      let list = await Promise.all(answer.map(async item=>{
        let obj = {
          patient_name:item.patient_name,
          patient_id:item.patient_id,
          replied:item.replied,
          problem:(await this.questionRepository.findOne({where:{id:item.questionId}})).problem,
          options:[]
        }
        if(item.optionId.length){
          await Promise.all(item.optionId.map(async item=>{
            obj.options.push((await this.questionOptionRepository.findOne({where:{id:item}})).option)
          })) 
        }

        return obj

      }))

      return {response:{response:list},ok:true}
    } catch (err) {
      return { response: { response: err.toString() }, ok: false }
    }
  }

}
