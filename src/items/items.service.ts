import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from './items.model';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class ItemsService {
  constructor(
      @InjectModel(Item)
      private itemModel: typeof Item,
    ) {}

  async create(dto: CreateItemDto) {
    const item = await this.itemModel.create(
     {...dto})
    return item
  }

  findAll() {
    return `This action returns all items`;
  }

  findOne(id: number) {
    return `This action returns a #${id} item`;
  }

  update(id: number, updateItemDto: UpdateItemDto) {
    return `This action updates a #${id} item`;
  }

  remove(id: number) {
    return `This action removes a #${id} item`;
  }
}
