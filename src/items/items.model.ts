
import { Table, Column, Model, DataType, Min } from 'sequelize-typescript';


@Table
export class Item extends Model{

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  type: string;

  @Min(0)
  @Column({
    type: DataType.INTEGER
  })
  quantity: number
  
  @Min(0.1)
  @Column({
    type: DataType.FLOAT
  })
  pricePerUnit: number

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false
  })
  hasImage: boolean
}
