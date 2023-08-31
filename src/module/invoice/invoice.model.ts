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
export class Invoice extends Model {
  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column
  ({ type: DataType.INTEGER })
  id: number;

  @ApiProperty()
   @Column
  ({ type: DataType.STRING })
  invoiceNumber: string;

  @HasMany(() => Cart )
  cart: Cart[];



  @ApiProperty()
  @Column
  ({ type: DataType.BIGINT })
  totalAmount: number;


  @ApiProperty()
  @Column({ type: DataType.DATE })
  dueDate: Date;

  
  @ApiProperty()
  @AllowNull(true)
  @Column({ type: DataType.STRING })
  status: 'pending' | 'paid' ;

}
