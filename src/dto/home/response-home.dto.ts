import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export default class HomeResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  address: string;

  @ApiProperty()
  @Expose()
  price: number;

  @ApiProperty({ example: ['wifi', 'pool'] })
  @Expose()
  facility: string[];

  @ApiProperty({ enum: ['house', 'apartment', 'villa'] })
  @Expose()
  type: string;

  @ApiProperty({ example: 4.9 })
  @Expose()
  rating: number;

  @ApiProperty({
    example: { lat: -8.69, lng: 115.168 },
  })
  @Expose()
  coordinate: {
    lat: number;
    lng: number;
  };

  @ApiProperty({
    example: [
      'http://domain/uploads/home/1.jpg',
      'http://domain/uploads/home/2.jpg',
    ],
  })
  @Expose()
  images: string[];

  // ❌ FIELD DB INTERNAL
  @Exclude()
  image: string;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;
}