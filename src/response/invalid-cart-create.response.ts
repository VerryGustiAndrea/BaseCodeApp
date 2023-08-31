import { ApiProperty } from '@nestjs/swagger';

export default class InvalidCreateCartResponse {
  @ApiProperty({ example: 400 })
  statusCode = 400;

  @ApiProperty({ example: 'Error Insert Data' })
  message = 'Error Insert Data';
}
