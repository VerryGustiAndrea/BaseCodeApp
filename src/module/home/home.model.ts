import { ApiProperty } from '@nestjs/swagger';
import {
  Table,
  Column,
  Model,
  DataType,
  AutoIncrement,
  PrimaryKey
} from 'sequelize-typescript';
import { IsNotEmpty, IsNumber, IsOptional, IsIn, Min, Max } from 'class-validator';

@Table
export class Home extends Model {
  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column({ type: DataType.INTEGER })
  id: number;

  @ApiProperty()
  @IsNotEmpty()
  @Column({ type: DataType.STRING })
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @Column({ type: DataType.TEXT })
  address: string;

  @ApiProperty()
  @IsNumber()
  @Column({ type: DataType.INTEGER })
  price: number;

  @Column({ type: DataType.JSON })
  facility: string[];

  @ApiProperty({ enum: ['house', 'apartment', 'villa'] })
  @IsIn(['house', 'apartment', 'villa'])
  @Column({
    type: DataType.ENUM('house', 'apartment', 'villa')
  })
  type: 'house' | 'apartment' | 'villa';

  @ApiProperty({ example: 4.5 })
  @Min(0)
  @Max(5)
  @Column({ type: DataType.FLOAT })
  rating: number;

  @ApiProperty({ example: 'home.jpg' })
  @Column({ type: DataType.TEXT })
  image: string; // contoh: img1.jpg|img2.jpg|img3.jpg

  @ApiProperty({
    example: { lat: -6.2, lng: 106.8 }
  })
  @Column({ type: DataType.JSON })
  coordinate: {
    lat: number;
    lng: number;
  };
}