import { ApiProperty } from '@nestjs/swagger';
class SuccessCreateCartDataInterface {
  @ApiProperty({ example: 1})
  id: number;

  @ApiProperty({ example: 1 })
  userId: number;

  @ApiProperty({ example: 108 })
  itemId: number;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 50 })
  totalPrice: number;

}

export default class SuccessCreateCartResponse {
  @ApiProperty()
  data: SuccessCreateCartDataInterface;

  @ApiProperty({ example: 'Successfully Add Cart' })
  message = 'Successfully Add Cart';

  @ApiProperty()
  meta: unknown;

  @ApiProperty({ example: 200 })
  statusCode = 200;
}
