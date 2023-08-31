import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

export default class LoginRequestDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'admin@admin.com' })
  email: string;

  @IsNotEmpty()
  @ApiProperty({ example: 'admin' })
  password: string;
}
