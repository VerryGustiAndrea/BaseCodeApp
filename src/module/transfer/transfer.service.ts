import { Injectable, Param } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateItemDto, UpdateItemDto } from '@/dto';
// import { Item } from './transfer.model';


@Injectable()
export default class TransferService {
  constructor(
    // @InjectModel(Item)
    // private ItemModel: typeof Item,
  ) { }




  async CheckBalanceToken(): Promise<any> {
    const data= {message: "test"}
    return data
  }

  // async findOne(id: number): Promise<Item | false> {
  //   const response = await this.ItemModel.findOne({ where: { id: id } });
  //   if (response) {
  //     return response
  //   } else {
  //     return false
  //   }
  // }

  // async findOneById(id: number): Promise<Item | null> {
  //   return await this.ItemModel.findOne({
  //     where: { id },
  //   });
  // }


  // async create(createItemDto: CreateItemDto): Promise<Item | false> {
  //   const createdMenu = new this.ItemModel({
  //     name: createItemDto.name,
  //     description: createItemDto.description,
  //     price: createItemDto.price,
  //     stock: createItemDto.stock,
  //   })

  //   try {
  //     await createdMenu.save()
  //     return createdMenu
  //   } catch (error) {
  //     return false
  //   }
  // }

  // async update(id: number, updateMenuDto: UpdateItemDto): Promise<{} | false> {

  //   const updatedMenu = {
  //     name: updateMenuDto.name,
  //     description: updateMenuDto.description,
  //     price: Number(updateMenuDto.price),
  //     stock: Number(updateMenuDto.stock),
  //   }

  //   try {
  //     const execute = await this.ItemModel.update(updatedMenu, { where: { id: id } });
  //     console.log(execute)
  //     return updatedMenu
  //   } catch (error) {
  //     return false
  //   }
  // }

  // async remove(id: number) {
  //   const response = await this.ItemModel.findOne({ where: { id: id } });
  //   if (response) {
  //     try {
  //       const execute = await this.ItemModel.destroy({ where: { id: id } })
  //       return true
  //     } catch (error) {
  //       return false
  //     }
  //   } else {
  //     return false
  //   }

  //   // return `This action removes a #${id} menu`;
  // }
}
