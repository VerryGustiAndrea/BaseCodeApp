import {
    IsEmail,
    IsString,
    IsNumber,
    IsOptional,
    IsMobilePhone,
    IsDateString,
    IsEthereumAddress,
    isEthereumAddress,
    IsNotEmpty,
    ValidateNested,
    IsAlphanumeric,
    IsAlpha,
    MinLength,
    MaxLength,
    isAlphanumeric,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export default class SendTokenDto {

    @IsNotEmpty()
    @MinLength(5)
    @IsAlphanumeric()
    @IsEthereumAddress()
    @ApiProperty({ example: '0xb2Fb956196dc93B91BfBeD56E57ACC459B40B5E2' })
    addressFrom?: string;

    @IsNotEmpty()
    @MinLength(5)
    @IsAlphanumeric()
    @ApiProperty({ example: '0xb2Fb956196dc93B91BfBeD56E57ACC459B40B5E2' })
    PrivateKeyAddressFrom?: string;

    
    @IsNotEmpty()
    @MinLength(5)
    @IsAlphanumeric()
    @IsEthereumAddress()
    @ApiProperty({ example: '0xF4CCAf52301b18fF286AACce9a0Fc42e056e2E5c' })
    addressTo?: string;

    @ApiProperty({ example: 1 })
    amount?: string;
}
