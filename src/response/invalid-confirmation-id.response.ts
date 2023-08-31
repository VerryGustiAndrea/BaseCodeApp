import { ApiProperty } from '@nestjs/swagger';

export default class InvalidConfirmationId {
  @ApiProperty({ example: 400 })
  statusCode = 400;

  @ApiProperty({ example: 'Invalid Confirmation ID' })
  message = 'Invalid Confirmation ID';
}
