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


export default class CreateInvoiceDto {

    
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    id?: number;
    // @IsOptional()

    @IsNotEmpty()
    @Type(() => Number)
    @ApiProperty({ example: [1,2,3] })
    cartId?: [];

}