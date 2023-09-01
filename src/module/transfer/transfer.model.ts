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

@Table
export class Transfer extends Model {
  @ApiProperty()
  @AutoIncrement
  @PrimaryKey
  @Column
  ({ type: DataType.INTEGER })
  id: number;

  @ApiProperty()
  @Column
  ({ type: DataType.STRING })
  name: string;

  @ApiProperty()
  @Column
  ({ type: DataType.BIGINT })
  description: string;

  @ApiProperty()
  @Column
  ({ type: DataType.BIGINT })
  price: number;

  @ApiProperty()
  @Column
  ({ type: DataType.BIGINT })
  stock: number;

}
