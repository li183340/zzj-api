import { PartialType } from '@nestjs/mapped-types';
import { CreateCyjDto } from './create-cyj.dto';

export class UpdateCyjDto extends PartialType(CreateCyjDto) {}
