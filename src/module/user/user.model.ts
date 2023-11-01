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
import { Paper } from '../paper/paper.model';
import { Payment } from '../payment/payment.model';

@Table
export class User extends Model {
  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column
  ({ type: DataType.INTEGER })
  id: number;
  
  @HasMany(() => Paper)
  paper: Paper[];

  @HasMany(() => Payment)
  payment: Payment[];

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
  role: string;


  @AllowNull(true)
  @Column({ type: DataType.STRING })
  confirmationId: string;
  
  @ApiProperty()
  @AllowNull(true)
  @Column({ type: DataType.DATE })
  dateConfirmed: Date;
  
}
