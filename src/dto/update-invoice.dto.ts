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
    IsIn
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';


export default class UpdateInvoiceDto {

    @IsNotEmpty()
    @Type(() => String)
    @ApiProperty({ enum: ['pending', 'paid']})  
    @IsIn(['pending', 'paid'])
    status?: 'pending'| 'paid';

    @IsNotEmpty()
    @Type(() => Date)
    @ApiProperty({ example: `2023-08-31T08:00:34.174Z` })
    dueDate?: Date;
}