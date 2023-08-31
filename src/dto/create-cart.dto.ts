import {
    IsEmail,
    IsString,
    IsNumber,
    IsOptional,
    IsMobilePhone,
    IsDateString,
    IsEthereumAddress,
    IsBtcAddress,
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

export default class CreateCartDto {

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    id?: number;
    // @IsOptional()


    @ApiProperty({ example: 108 })
    @Type(() => Number)
    @IsNumber()
    itemId?: number;

    @ApiProperty({ example: 2 })
    @Type(() => Number)
    @IsNumber()
    quantity?: number;
}
