import { PartialType } from '@nestjs/mapped-types';
import {default as CreateCartDto } from './create-cart.dto';

export default class UpdateCartDto extends PartialType(CreateCartDto) { }
