import { ApiProperty } from '@nestjs/swagger';

import {
  Column,
  Table,
  AutoIncrement,
  DataType,
  AllowNull,
  Model,
  ForeignKey,
  BelongsTo,
  PrimaryKey,
  HasMany
} from 'sequelize-typescript';
import { User } from '../user/user.model';
import { IsNotEmpty, IsIn, IsNumber, IsBoolean, IsOptional } from 'class-validator';

@Table
export class Payment extends Model {
  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column
  ({ type: DataType.INTEGER })
  id: number;
  
  @ApiProperty()
  @IsOptional()
  @Column({ type: DataType.INTEGER })
  @ForeignKey(() => User)
  userId: number;

  @BelongsTo(() => User)
  user: User;


  @ApiProperty()
  @Column
  ({ type: DataType.STRING })
  desc: string;

  @ApiProperty()
  @Column({ type: DataType.STRING })
  image: string;

  @Column({ type: DataType.STRING })
  status: 'pending' | 'approved' | 'rejected';


  
  
}
