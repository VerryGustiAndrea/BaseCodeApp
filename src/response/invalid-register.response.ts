import { ApiProperty } from '@nestjs/swagger';

export default class InvalidRegisterResponse {
  @ApiProperty({ example: 400 })
  statusCode = 400;

  @ApiProperty({ example: 'User already exists' })
  message = 'User already exists';
}
