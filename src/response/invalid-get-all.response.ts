import { ApiProperty } from '@nestjs/swagger';

export default class InvalidGetAllResponse {
  @ApiProperty({ example: 400 })
  statusCode = 400;

  @ApiProperty({ example: 'Error Get Data' })
  message = 'Error Get Data';
}
