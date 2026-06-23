import { PartialType } from '@nestjs/mapped-types';
import { CreateHosdeDto } from './create-hosde.dto';

export class UpdateHosdeDto extends PartialType(CreateHosdeDto) {}
