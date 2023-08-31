import { ApiProperty } from '@nestjs/swagger';
class LoginDataInterface {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  twoFaEnabled: number;

  @ApiProperty()
  twoFaEmailEnabled: number;

}

class LoginMetaInterface { }

export default class LoginResponse {
  @ApiProperty()
  data: LoginDataInterface;

  @ApiProperty({ example: 'Successfully logged in' })
  message = 'Successfully logged in';

  @ApiProperty()
  meta: LoginMetaInterface;

  @ApiProperty({ example: 200 })
  statusCode: number;
}

