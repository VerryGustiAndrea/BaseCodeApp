import { Injectable, Param } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';

import { CreateCartDto , UpdateCartDto} from'@/dto';
import { Cart } from './cart.model';
import { Item } from '../item/item.model';
import { User } from '../user/user.model';
import { Invoice } from '../invoice/invoice.model';


@Injectable()
export default class CartService {
  constructor(
    @InjectModel(Cart)
    private cartModel: typeof Cart
  ) { }




  async findAll(): Promise<Cart[]> {
    return this.cartModel.findAll({include: [{ model: User}, {model : Item}, {model : Invoice }]});
  }

  async findOne(id: number): Promise<Cart | false> {
    const response = await this.cartModel.findOne({ where: { id: id } });
    if (response) {
      return response
    } else {
      return false
    }
  }

  
  async checkCartExisting(itemId: number, userId: number): Promise<Cart | null> {
    return await this.cartModel.findOne({
      where: { itemId, userId ,invoiceId:null},
    });
  }

    
  async findOneById(id: number, userId: number): Promise<Cart | null> {
    return await this.cartModel.findOne({
      where: { id, userId },
    });
  }


  async checkExsitingCart(id: number, userId :number): Promise<Cart | null> {
    return await this.cartModel.findOne({
      where: { id , userId, invoiceId:null},
    });
  }


  async create( createCartDto: CreateCartDto,  userId: number, price: number,): Promise<Cart | false> {
    
    const createdMenu = new this.cartModel({
      userId: userId,
      itemId: createCartDto.itemId,
      quantity: createCartDto.quantity,
      totalPrice: createCartDto.quantity * price
    })

    try {
      await createdMenu.save()
      return createdMenu
    } catch (error) {
      return false
    }
  }

  async updateCartInvoiceNumber( id: number, invoiceId :number): Promise<Cart | false> {
    
    let checkCart =await this.cartModel.findOne({
      where: { id , invoiceId: null},
    });
    if (checkCart) {
      checkCart.invoiceId=invoiceId
      await checkCart.save()
    } else {
      return false
    }

  }






  async remove(id: number) {
    const response = await this.cartModel.findOne({ where: { id: id } });
    if (response) {
      try {
        const execute = await this.cartModel.destroy({ where: { id: id } })
        console.log(execute)
        return true
      } catch (error) {
        return false
      }
    } else {
      return false
    }
    // return `This action removes a #${id} menu`;
  }
}
