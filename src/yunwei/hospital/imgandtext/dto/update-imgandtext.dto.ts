import { PartialType } from '@nestjs/mapped-types';
import { CreateImgandtextDto } from './create-imgandtext.dto';

export class UpdateImgandtextDto extends PartialType(CreateImgandtextDto) {}
