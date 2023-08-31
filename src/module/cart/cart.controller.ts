import { Controller, Request, Get, Post, Body, Patch, Param, Delete,  UseGuards, UseInterceptors, UploadedFile, UploadedFiles,HttpStatus , HttpCode } from '@nestjs/common';
import { CartService, ItemService } from '@/services';
import { CreateCartDto, UpdateCartDto } from '@/dto';
import { Response, ErrorResponse } from '../../library';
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
import {
  InvalidCreateItemResponse,
  SuccessCreateItemResponse,
  InvalidGetAllResponse,
  SuccessGetAllItemResponse,
  InvalidGetAllDataNotExistResponse,
  SuccessGetByItemResponse,
  SuccessCreateCartResponse,
  InvalidCreateCartResponse
} from '@/response';
import { UserAuthGuard } from '@/module/user-auth/user-auth.guard';

@ApiTags('cart')
@Controller('cart')
export default class CartController {
  constructor(private readonly cartService: CartService,
    private itemService: ItemService,) { }



  @Get()
  async getAllCart() {
    const response = await this.cartService.findAll();
    return Response(response, 'Success', 200);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const response = await this.cartService.findOne(+id);
    if (response !== false) {
      return Response(response, 'Success', 200);
    } else {
      return Response(null, 'Data Not Found!', 204);
    }
  }


 


  @Post('/add')
  @HttpCode(200)
  @ApiBearerAuth()
  @UseGuards(UserAuthGuard)
  @ApiResponse({
    status: 201,
    description: 'Item created',
    type: SuccessCreateCartResponse,
  })
  @ApiResponse({
    status: 500,
    description: 'Error Insert Data',
    type: InvalidCreateCartResponse,
  })
  async create(
    @Body() createCartDto: CreateCartDto,  @Request() req: any
  ) {
    let checkItem = await this.itemService.findOneById(createCartDto.itemId);
    const checkCartExisting = await this.cartService.checkCartExisting(createCartDto.itemId,req.user.id );
    if(checkItem == null){
      return ErrorResponse('Item not Found', 400);
    }

    if(checkCartExisting){
      if(createCartDto.quantity < 1){
        console.log(checkCartExisting.id)
        const execute = await this.cartService.remove(checkCartExisting.id);
        if (execute == false) {
          return ErrorResponse('Error Delete Data', 500);
        } else if (execute == true) {
          return Response(null, 'Successfully Deleted', 201);
        }
      }
      checkCartExisting.quantity= createCartDto.quantity
      checkCartExisting.totalPrice= createCartDto.quantity * checkItem.price
      await checkCartExisting.save()
      return Response(checkCartExisting, 'Successfully Add Item', 201);
      
    }else{
      if(createCartDto.quantity < 1){
        return ErrorResponse('Quantity must more than 0', 400);
      }
      const response = await this.cartService.create(createCartDto,req.user.id, checkItem.price);
      if (response === false) {
        return ErrorResponse('Error Insert Data', 400);
      } else {
        return Response(response, 'Successfully Add Item', 201);
  
      }
    }
   
  }




  @Delete(':id')
  async remove(@Param('id') id: number) {
    const execute = await this.cartService.remove(+id);
    if (execute == false) {
      return ErrorResponse('Error Delete Data', 500);
    } else if (execute == true) {
      return Response(null, 'Successfully Deleted', 201);
    }
  }
}
