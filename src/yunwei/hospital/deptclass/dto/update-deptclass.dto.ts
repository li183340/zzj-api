import { PartialType } from '@nestjs/mapped-types';
import { CreateDeptclassDto } from './create-deptclass.dto';

export class UpdateDeptclassDto extends PartialType(CreateDeptclassDto) {}
