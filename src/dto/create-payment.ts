
  import { ApiProperty } from '@nestjs/swagger';
import {
   IsIn,
   IsNotEmpty,
   IsNumber,
} from 'class-validator';

export default class CreatePaymentDto {
   @ApiProperty()
   @IsNotEmpty()
   desc: string;

   @ApiProperty({ type: 'string', format: 'binary' })
   image: string;
}

class Images {
   fieldname: string;
   originalname: string;
   encoding: string;
   mimetype: string;
   buffer: Buffer;
}
export class UserPaymentImage {
   image: Images[];
}