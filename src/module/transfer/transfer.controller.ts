import { Controller,Query, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, UploadedFiles,HttpStatus , HttpCode} from '@nestjs/common';
import {  TransferService } from '@/services';
// import { Item } from './transfer.model';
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
import { CreateItemDto, SendTokenDto, UpdateItemDto } from '@/dto';
import {
  InvalidCreateItemResponse,
  SuccessCreateItemResponse,
  InvalidGetAllResponse,
  SuccessGetAllItemResponse,
  InvalidGetAllDataNotExistResponse,
  SuccessGetByItemResponse
} from '@/response';
import { UserAuthGuard } from '@/module/user-auth/user-auth.guard';





@ApiTags('Transfer')
@Controller('transfer')
export default class TransferController {
  constructor(private readonly transferService: TransferService) { }



  @Get('CheckBalance')
  @HttpCode(200)
  async checkBalance(@Query('address') address: string) {
    try {
      const response = await this.transferService.CheckBalanceToken(address);
      return Response(response, 'Success', 200);
    } catch (error) {
      return ErrorResponse('Error Fething Balance', 400);
    }
   
    
  }

  @Post('/sendEtherium')
  async sendEtherium(
    @Body() sendTokenDto: SendTokenDto
  ) {
    
    // try {
      const response = await this.transferService.SendEtherium(sendTokenDto);
    //   return Response(response, 'Success', 200);
    // } catch (error) {
    //   return ErrorResponse('Error Fething Balance', 400);
    // }
  }

    
  @Post('/sendStarxToken')
  async sendStarxToken(
    @Body() sendTokenDto: SendTokenDto
  ) {
    
    try {
      const response = await this.transferService.SendStarxToken(sendTokenDto);
      return Response(response, 'Success', 200);
    } catch (error) {
      return ErrorResponse('Error Fething Balance', 400);
    }
  }


  
  // @Get(':id')
  // @HttpCode(200)
  // @ApiResponse({
  //   status: 201,
  //   description: 'Item created',
  //   type: SuccessGetByItemResponse,
  // })
  // @ApiResponse({
  //   status: 400,
  //   description: 'Error Get Data',
  //   type: InvalidGetAllResponse,
  // })
  // @ApiResponse({
  //   status: 204,
  //   description: 'Data Not Exist',
  //   type: InvalidGetAllDataNotExistResponse,
  // })
  // async findOne(@Param('id') id: string) {
  //   const response = await this.itemService.findOne(+id);
  //   if (response !== false) {
  //     return Response(response, 'Success', 200);
  //   } else {
  //     return Response(null, 'Data Not Exist', 204);
  //   }
  // }

  
  // @Post('/create')
  // @ApiBearerAuth()
  // @UseGuards(UserAuthGuard)
  // @HttpCode(200)
  // @ApiResponse({
  //   status: 201,
  //   description: 'Item created',
  //   type: SuccessCreateItemResponse,
  // })
  // @ApiResponse({
  //   status: 500,
  //   description: 'Error Insert Data',
  //   type: InvalidCreateItemResponse,
  // })
  // async create(
  //   @Body() createItemDto: CreateItemDto
  // ) {
  //   const response = await this.itemService.create(createItemDto);
  //   if (response === false) {
  //     return ErrorResponse('Error Insert Data', 400);
  //   } else {
  //     return Response(response, 'Successfully Add Item', 201);

  //   }
  // }

  // @Get('recomend')
  // async getMenuRecomend() {
  //   const response = await this.itemService.getMenuRecomend();
  //   if (response !== false) {
  //     return Response(response, 'Success', 200);
  //   } else {
  //     return Response(null, 'Data Not Found!', 204);
  //   }
  // }

  // @Get('category/:id')
  // async findByCategory(@Param('id') id: string) {
  //   const response = await this.itemService.findByCategory(+id);
  //   if (response !== false) {
  //     return Response(response, 'Success', 200);
  //   } else {
  //     return Response(null, 'Data Not Found!', 204);
  //   }
  // }



  // @Patch(':id')
  // async update(@Param('id') id: number, @Body() updateMenuDto: UpdateItemDto) {
  //   // if (!file) {
  //   // return ErrorResponse('Error Image not found', 500);
  //   // }
  //   const execute = await this.itemService.update(id, updateMenuDto);
  //   if (execute == false) {
  //     return ErrorResponse('Error Update Data', 500);
  //   } else if (execute) {
  //     return Response(execute, 'Successfully Update Data', 200);
  //   }
  // }

  // @Delete(':id')
  // @HttpCode(200)
  // @ApiResponse({
  //   status: 200,
  //   description: 'Successfully Deleted',
  //   type: SuccessGetByItemResponse,
  // })
  // @ApiResponse({
  //   status: 400,
  //   description: 'Error Data Not Exist',
  //   type: InvalidGetAllResponse,
  // })
  // async remove(@Param('id') id: number) {
  //   const execute = await this.itemService.remove(+id);
  //   if (execute == false) {
  //     console.log("response")
  //     return ErrorResponse('Error Data Not Exist', HttpStatus.BAD_REQUEST);
  //   } else if (execute == true) {
  //     return Response(null, 'Successfully Deleted', 201);
  //   }
  // }
}
