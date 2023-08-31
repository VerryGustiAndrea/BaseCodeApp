import { ApiProperty } from '@nestjs/swagger';
class InvalidGetAllDataNotExistInterface {
 
}

export default class InvalidGetAllDataNotExistResponse {
  @ApiProperty()
  data: InvalidGetAllDataNotExistInterface;

  @ApiProperty({ example: 'Data Not Exist' })
  message = 'Data Not Exist';

  @ApiProperty()
  meta: unknown;

  @ApiProperty({ example: 204 })
  statusCode = 204;
}
