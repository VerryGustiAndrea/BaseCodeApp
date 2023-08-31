import { ApiProperty } from '@nestjs/swagger';
class RegisterDataInterface {
  @ApiProperty()
  accessToken: string;
}

export default class RegisterResponse {
  @ApiProperty()
  data: RegisterDataInterface;

  @ApiProperty({ example: 'User created' })
  message = 'User created';

  @ApiProperty()
  meta: unknown;

  @ApiProperty({ example: 200 })
  statusCode = 200;
}
