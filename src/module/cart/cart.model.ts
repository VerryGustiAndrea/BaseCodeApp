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
import { Item } from '../item/item.model';
import { Invoice } from '../invoice/invoice.model';

@Table
export class Cart extends Model {

  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column
  ({ type: DataType.INTEGER })
  id: number;
  
  @ApiProperty()
  @ForeignKey(() => Invoice)
  @Column({ type: DataType.INTEGER })
  invoiceId: number;

  @BelongsTo(() => Invoice)
  invoice: Invoice;


  @ApiProperty()
  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  userId: number;

  @BelongsTo(() => User)
  user: User;

 
  @ApiProperty()
  @ForeignKey(() => Item)
  @Column({ type: DataType.INTEGER })
  itemId: number;



  @Column
  ({ type: DataType.BIGINT })
  quantity: number;

  @BelongsTo(() => Item)
  item: Item;

  @ApiProperty()
  @Column
  ({ type: DataType.BIGINT })
  totalPrice: number;



}
