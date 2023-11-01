import { PartialType } from '@nestjs/mapped-types';
import {default as CreateCartDto } from './create-payment';

export default class UpdateCartDto extends PartialType(CreateCartDto) { }
