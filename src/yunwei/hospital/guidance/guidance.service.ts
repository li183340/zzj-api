import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { BodyPart } from './entities/body-part.entity';
import { BodyPartDept } from './entities/body-part-dept.entity';
import { Dept } from '../deptclass/entities/dept.entity';
import { CreateBodyPartDto } from './dto/create-body-part.dto';

@Injectable()
export class GuidanceService {
  constructor(
    @InjectRepository(BodyPart, 'zzj')
    private readonly bodyPartRepository: Repository<BodyPart>,
    @InjectRepository(BodyPartDept, 'zzj')
    private readonly bodyPartDeptRepository: Repository<BodyPartDept>,
    @InjectRepository(Dept, 'zzj') private readonly deptRepository: Repository<Dept>,
  ) {}

  async create(dto: CreateBodyPartDto) {
    try {
      const part = this.bodyPartRepository.create({
        campusId: dto.campusId ?? null,
        partKey: dto.partKey,
        partName: dto.partName,
        gender: dto.gender && ['male', 'female', 'common'].includes(dto.gender) ? dto.gender : 'common',
        sort: dto.sort ?? 0,
        status: dto.status ?? true,
      });
      await this.bodyPartRepository.save(part);
      return { response: { response: part }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findAll(req: { campusId?: number | null; gender?: string }) {
    try {
      const qb = this.bodyPartRepository
        .createQueryBuilder('p')
        .where('p.status = :status', { status: true })
        .leftJoinAndSelect('p.depts', 'depts')
        .leftJoinAndSelect('depts.dept', 'dept');
      if (req.campusId != null ) {
        qb.andWhere('(p.campusId = :campusId OR p.campusId IS NULL)', { campusId: req.campusId });
      }
      if (req.gender && ['male', 'female', 'common'].includes(req.gender)) {
        qb.andWhere('(p.gender = :gender OR p.gender = :common)', {
          gender: req.gender,
          common: 'common',
        });
      }
      const list = await qb
        .orderBy('p.sort', 'ASC')
        .addOrderBy('p.id', 'ASC')
        .getMany();
      const result = list.map((p) => ({
        id: p.id,
        campusId: p.campusId,
        partKey: p.partKey,
        partName: p.partName,
        gender: (p as any).gender || 'common',
        sort: p.sort,
        status: p.status,
        depts: (p.depts || [])
          .sort((a, b) => a.sort - b.sort)
          .map((d) => d.dept && { id: d.dept.id, deptName: d.dept.deptName, deptCode: d.dept.deptCode })
          .filter(Boolean),
      }));
      return { response: { response: result }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async findOne(req: { id: number }) {
    try {
      const part = await this.bodyPartRepository.findOne({
        where: { id: req.id },
        relations: ['depts', 'depts.dept'],
      });
      if (!part) return { response: { response: '未找到' }, ok: false };
      const depts = (part.depts || [])
        .sort((a, b) => a.sort - b.sort)
        .map((d) => d.dept && { id: d.dept.id, deptName: d.dept.deptName, deptCode: d.dept.deptCode })
        .filter(Boolean);
      return {
        response: {
          response: {
            id: part.id,
            campusId: part.campusId,
            partKey: part.partKey,
            partName: part.partName,
            gender: (part as any).gender || 'common',
            sort: part.sort,
            status: part.status,
            depts,
          },
        },
        ok: true,
      };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async update(req: Partial<BodyPart> & { id: number }) {
    try {
      const part = await this.bodyPartRepository.findOne({ where: { id: req.id } });
      if (!part) return { response: { response: '未找到' }, ok: false };
      if (req.partKey != null) part.partKey = req.partKey;
      if (req.partName != null) part.partName = req.partName;
      if (req.campusId !== undefined) part.campusId = req.campusId ?? null;
      if (req.gender != null && ['male', 'female', 'common'].includes(req.gender)) (part as any).gender = req.gender;
      if (req.sort != null) part.sort = req.sort;
      if (req.status != null) part.status = req.status;
      await this.bodyPartRepository.save(part);
      return { response: { response: '操作成功' }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  async remove(req: { id: number }) {
    try {
      await this.bodyPartDeptRepository.delete({ bodyPartId: req.id });
      await this.bodyPartRepository.delete(req.id);
      return { response: { response: '操作成功' }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }

  /** 设置某部位关联的科室（覆盖） */
  async setDepts(req: { bodyPartId: number; deptIds: number[] }) {
    try {
      await this.bodyPartDeptRepository.delete({ bodyPartId: req.bodyPartId });
      for (let i = 0; i < req.deptIds.length; i++) {
        const row = this.bodyPartDeptRepository.create({
          bodyPartId: req.bodyPartId,
          deptId: req.deptIds[i],
          sort: i,
        });
        await this.bodyPartDeptRepository.save(row);
      }
      return { response: { response: '操作成功' }, ok: true };
    } catch (err) {
      return { response: { response: err.toString() }, ok: false };
    }
  }
}
