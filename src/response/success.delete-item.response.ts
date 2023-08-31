import { ApiProperty } from '@nestjs/swagger';
class SuccessGetAllItemDataInterface {

}

export default class SuccessDeleteItemResponse {
  @ApiProperty()
  data: SuccessGetAllItemDataInterface;

  @ApiProperty({ example: 'Successfully Deleted' })
  message = 'Successfully Deleted';

  @ApiProperty()
  meta: unknown;

  @ApiProperty({ example: 200 })
  statusCode = 200;
}
