import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsArray,
  IsString,
  IsIn,
  Min,
  Max,
} from 'class-validator';
import { Exclude, Expose } from 'class-transformer';

export default class CreateHomeDto {
  @ApiProperty()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  address: string;

  @ApiProperty()
  // @IsNumber()
  price: number;

  @ApiProperty({ example: ['wifi', 'ac'] })
  // @IsArray()
  @IsString({ each: true })
  facility: string[];

  @ApiProperty({ enum: ['house', 'apartment', 'villa'] })
  @IsIn(['house', 'apartment', 'villa'])
  type: 'house' | 'apartment' | 'villa';

  @ApiProperty({ example: 4.5 })
  // @Min(0)
  // @Max(5)
  rating: string;

  @ApiProperty({
    example: { lat: -6.2, lng: 106.8 },
  })
  coordinate: {
    lat: number;
    lng: number;
  };

  @ApiProperty({
    type: 'string',
    format: 'binary',
    isArray: true,
    required: true,
  })
  images: any;
}