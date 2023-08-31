import { ApiProperty } from '@nestjs/swagger';

export default class InvalidDeleteResponse {
  @ApiProperty({ example: 400 })
  statusCode = 400;

  @ApiProperty({ example: 'Error Delete Data' })
  message = 'Error Delete Data';
}
