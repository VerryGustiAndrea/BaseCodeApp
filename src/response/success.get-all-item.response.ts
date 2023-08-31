import { ApiProperty } from '@nestjs/swagger';
class SuccessGetAllItemDataInterface1 {
  @ApiProperty({ example: 1})
  id: number;

  @ApiProperty({ example: 'Test Name' })
  name: string;

  @ApiProperty({ example: 'Test Description' })
  description: string;

  @ApiProperty({ example: 100000 })
  price: number;

  @ApiProperty({ example: 50 })
  stock: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

class SuccessGetAllItemDataInterface2 {
  @ApiProperty({ example: 2})
  id: number;

  @ApiProperty({ example: 'Test Name' })
  name: string;

  @ApiProperty({ example: 'Test Description' })
  description: string;

  @ApiProperty({ example: 100000 })
  price: number;

  @ApiProperty({ example: 50 })
  stock: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export default class SuccessGetAllItemResponse {
  @ApiProperty()
  data: [SuccessGetAllItemDataInterface1, SuccessGetAllItemDataInterface2];

  @ApiProperty({ example: 'Successfully Add Item' })
  message = 'Successfully Add Item';

  @ApiProperty()
  meta: unknown;

  @ApiProperty({ example: 200 })
  statusCode = 200;
}
