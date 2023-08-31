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
import { Cart } from '../cart/cart.model';

@Table
export class User extends Model {
  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column
  ({ type: DataType.INTEGER })
  id: number;

  @HasMany(() => Cart )
  cart: Cart[];


  @ApiProperty()
  @Column
  ({ type: DataType.STRING })
  name: string;

  @ApiProperty()
  @Column
  ({ type: DataType.STRING })
  email: string;

  @ApiProperty()
  @Column
  ({ type: DataType.STRING })
  password: string;


  @ApiProperty()
  @Column
  ({ type: DataType.STRING })
  address: string;


  @AllowNull(true)
  @Column({ type: DataType.STRING })
  confirmationId: string;
  
  @ApiProperty()
  @AllowNull(true)
  @Column({ type: DataType.DATE })
  dateConfirmed: Date;
  
}
