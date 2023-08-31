import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

export default class AuthValidateUser {
  @IsNotEmpty()
  @ApiProperty({ example: 'CFBCMSQ4KA7XMJI5' })
  twoFaSecret: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNotEmpty()
  @ApiProperty({ example: 'twoFaAuthToken' })
  token: string;

}
