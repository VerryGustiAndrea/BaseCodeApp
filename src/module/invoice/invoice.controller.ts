import { Controller,Query, Request, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, UploadedFiles,HttpStatus , HttpCode } from '@nestjs/common';
import { CartService, InvoiceService, ItemService } from '@/services';
import { Invoice } from './invoice.model';
import { Response, ErrorResponse } from '../../library';
import { json } from 'sequelize';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiResponse,
  ApiTags,
  ApiOperation
} from '@nestjs/swagger';
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from '@nestjs/platform-express';
import { UserAuthGuard } from '@/module/user-auth/user-auth.guard';
import { CreateInvoiceDto , UpdateInvoiceDto} from'@/dto';

@ApiTags('invoice')
@Controller('invoice')
export default class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService,
    private cartService: CartService) { }



  @Get()
  async getMenu() {
    const response = await this.invoiceService.findAll();
    return Response(response, 'Success', 200);
  }

  @Get('All')
  async getAllWithPage( @Query('page') page: number) {
    console.log(page)
    const response = await this.invoiceService.findAllPaging(page);
    return Response(response, 'Success', 200);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const response = await this.invoiceService.findOne(+id);
    if (response !== false) {
      return Response(response, 'Success', 200);
    } else {
      return Response(null, 'Data Not Found!', 204);
    }
  }


  @Post('createInvoice')
  @HttpCode(200)
  @ApiBearerAuth()
  @UseGuards(UserAuthGuard)
  async create(
    @Body() createInvoiceDto: CreateInvoiceDto,
    @Request() req: any
  ) {   
    const createInvoice = await this.invoiceService.create( req.user.id);
    
    if (createInvoice) {
      let totalAmount =0
      //loop cart item
      for (let index = 0; index < createInvoiceDto.cartId.length; index++) {
        const element = createInvoiceDto.cartId[index];
        const checkExistingCart = await this.cartService.checkExsitingCart(element, req.user.id );

        //checkout available item in cart
        if(checkExistingCart){
          const checkPrice = await this.cartService.findOneById(element, req.user.id );
          totalAmount= totalAmount+checkPrice.totalPrice        
          //updateInvoiceNumber
          await this.cartService.updateCartInvoiceNumber(element, createInvoice.id );
          //updateStock          
          await this.invoiceService.updateStockInvoiceNumber(checkPrice.itemId, checkPrice.quantity);
        
          
      
        }
      }  
      //update total amount invoice
      createInvoice.totalAmount=totalAmount
      await createInvoice.save()    

      const checkResultInvoice = await this.invoiceService.checkResultInvoice( createInvoice.id );
      if((checkResultInvoice.cart).length == 0){
        //no item checkout
        await this.invoiceService.remove(checkResultInvoice.id);
        return ErrorResponse('No Item Checkouted!', 400);
      }else{

        return Response(checkResultInvoice, 'Successfully Added', 201);
      }

    }else{
      return ErrorResponse('Error Create Invoice', 500);
    }
  }

  @Patch('updateInovice/:id')
  async update(@Param('id') id: number, @Body() updateInvoiceDto: UpdateInvoiceDto) {
    const execute = await this.invoiceService.updateInvoice(id, updateInvoiceDto  );
    if (execute == false) {
      return ErrorResponse('Error Update Data', 500);
    } else if (execute == null) {
      return Response(null, 'Data Not Found!', 204);
    }else if (execute) {
      return Response(execute, 'Successfully Update Data', 200);
    }
  }

  @Delete('deleteInvoice/:id')
  async remove(@Param('id') id: number) {
    const execute = await this.invoiceService.remove(+id);
    if (execute == false) {
      return ErrorResponse('Error Delete Data', 500);
    } else if (execute == true) {
      return Response(null, 'Successfully Deleted', 201);
    }
  }
}
