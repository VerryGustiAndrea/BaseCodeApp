import { PartialType } from '@nestjs/mapped-types';
import { default as CreateItemDto } from './create-item.dto';

export default class UpdateItemDto extends PartialType(CreateItemDto) { }
