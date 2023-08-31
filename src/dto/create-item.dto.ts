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

export default class CreateItemDto {

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    id?: number;
    // @IsOptional()

    @IsNotEmpty()
    @MinLength(5)
    // @IsOptional()
    @IsAlphanumeric()
    @ApiProperty({ example: 'item1' })
    name?: string;

    @IsOptional()
    @ApiProperty({ example: 'description' })
    description?: string;

    // @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @ApiProperty({ example: 100000 })
    price?: number;

    // @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @ApiProperty({ example: 50 })
    stock?: number;



}



//  class CreateMenuImage {
//     file: Images[];
// }
