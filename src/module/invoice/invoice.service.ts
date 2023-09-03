import { Injectable, Param, forwardRef, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';

import { CreateInvoiceDto , UpdateInvoiceDto} from'@/dto';
import { Invoice } from './invoice.model';
import { Cart } from '../cart/cart.model';
import { Item } from '../item/item.model';
import {ItemService} from '@/services';
import { User } from '../user/user.model';


@Injectable()
export default class InvoiceService {
  constructor(
    @InjectModel(Invoice)
    private invoiceModel: typeof Invoice,
    @Inject(forwardRef(() => ItemService))
    private itemService: ItemService
  ) { }




  async findAll(): Promise<Invoice[]> {
    return this.invoiceModel.findAll({include: [{
      model: Cart, 
      include: [{ model: User}, {model : Item}], 
    }]});
  }


  async findAllPaging(offset: number): Promise<Invoice[]> {
    return this.invoiceModel.findAll({include: [{
      model: Cart
    }],
    offset: Number((offset - 1) * 10),
    limit: 10});
  }


  async findOne(id: number): Promise<Invoice | false> {
    const response = await this.invoiceModel.findOne({ where: { id: id },
      include: [{
      model: Cart
    }] });
    if (response) {
      return response
    } else {
      return false
    }
  }

  async checkResultInvoice (id: number): Promise<Invoice > {
    const response = await this.invoiceModel.findOne({
      include: [{
      model: Cart
    }],
     where: { id: id } });
     return response

  }


  async updateStockInvoiceNumber( id: number, quantity: number): Promise<Item | false> {
      let updateItemStock =await this.itemService.findOneById(id);
      console.log("updateItemStockservice ", updateItemStock)
      updateItemStock.stock=updateItemStock.stock-quantity
      console.log("stock ", updateItemStock.stock)
      await updateItemStock.save()
      return updateItemStock
  }

  async findByCategory(id: number): Promise<Invoice[] | false> {
    const response = await this.invoiceModel.findAll({ where: { m_category_menu: id } });
    if (response.length == 0) {
      return false
    } else if (response) {
      console.log("disini")
      return response
    } else {
      return false
    }
  }

  async create( userId:number ): Promise<Invoice > {
    var date = new Date();
    date.setDate(date.getDate() + 1);
    const createdMenu = new this.invoiceModel({
      invoiceNumber: "STRWRKS"+ (Math.random() + 1).toString(36).substring(4).toUpperCase(),
      userId: userId,
      dueDate: date,
      status: 'pending',
    })
    await createdMenu.save()
    return createdMenu
  }

  
  async updateInvoice(id: number, updateInvoiceDto: UpdateInvoiceDto): Promise<{} | false> {
    let check = await this.invoiceModel.findOne({ where: { id: id },
      include: [{
      model: Cart
    }] });
    if (check) {
     check.status=updateInvoiceDto.status
     check.dueDate=updateInvoiceDto.dueDate
     await check.save()
     return check
    } else {
      return check
    }

  }


  // async update(id: number, updateMenuDto: UpdateInvoiceDto): Promise<{} | false> {

  //   const updatedMenu = {
  //     status:String(updateMenuDto.status) ,
  //     dueDate: updateMenuDto.dueDate
  //   }

  //   try {
  //     const execute = await this.invoiceModel.update(updatedMenu, { where: { id: id } });
  //     console.log(execute)
  //     return updatedMenu
  //   } catch (error) {
  //     return false
  //   }
  // }

  async remove(id: number) {

    try {
      const execute = await this.invoiceModel.destroy({ where: { id: id } })
      console.log(execute)
      return true
    } catch (error) {
      return false
    }
    // return `This action removes a #${id} menu`;
  }
}
