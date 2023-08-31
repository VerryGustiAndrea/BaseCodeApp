import { ApiProperty } from '@nestjs/swagger';

export default class EmailAddressConfirmed {
  @ApiProperty()
  data = {};

  @ApiProperty({ example: 'Your email address has been confirmed' })
  message = 'Your email address has been confirmed';

  @ApiProperty()
  meta: unknown;

  @ApiProperty({ example: 200 })
  statusCode = 200;
}
