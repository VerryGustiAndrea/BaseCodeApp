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
import { Big, RoundingMode } from 'bigdecimal.js';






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

  
    
  @Post('/sendStarxToken')
  async sendStarxToken(
    @Body() sendTokenDto: SendTokenDto
  ) {
    let starxBalance
    //chack STARX balance    
    try {
      const CheckEnoughStarxAmount = await this.transferService.CheckEnoughStarxAmount(sendTokenDto);
      if(CheckEnoughStarxAmount){
      console.log("STARX Amount Available !!")
      starxBalance = CheckEnoughStarxAmount
      }
    } catch (error) {
      if(error.code == 'ETIMEDOUT'){
        return ErrorResponse('Error Connection Timeout To Blockchain', 400);
      }
      if(error.response == 'Contract error'){
        return ErrorResponse('Error Invalid Contract Address', 400);
      }
      return ErrorResponse('Insufficient STARX amount!', 400);
    }
    
    try {
      console.log("Transfer Section")
      const response = await this.transferService.SendStarxToken(sendTokenDto, starxBalance);
      console.log(response)
        if(response.status ==false){
          return ErrorResponse('Contract error', 400);
        }else{
          return Response(response, 'Success', 200);

        }
      
    } catch (error) {
      if(error.code == 'ETIMEDOUT'){
        return ErrorResponse('Error Connection Timeout To Blockchain', 400);
      }
      if(error.response == 'Contract error'){
        return ErrorResponse('Error Invalid Contract Address', 400);
      }
      if(error.error){
        if(error.error.message == 'already known'){
          return ErrorResponse('Your Transaction Already Known', 400);
        }
      } 
      return ErrorResponse('Error Making Transfer Transaction', 400);
    }
  }

  @Post('/sendEtherium')
  async sendEtherium(
    @Body() sendTokenDto: SendTokenDto
  ) {
    let ethBalance
    //chack ETH balance    
    try {
      const CheckEnoughEthAmount = await this.transferService.CheckEnoughEthAmount(sendTokenDto);
      if(CheckEnoughEthAmount){
      ethBalance = CheckEnoughEthAmount
      console.log("Etherium Amount Available !!")
      }
    } catch (error) {
      if(error.code == 'ETIMEDOUT'){
        return ErrorResponse('Error Connection Timeout To Blockchain', 400);
      }
      if(error.response == 'Contract error'){
        return ErrorResponse('Error Invalid Contract Address', 400);
      }
      return ErrorResponse('Insufficient Etherium amount!', 400);
    }

    //transfer
    try {
      console.log("Transfer Section")
      const response = await this.transferService.SendEtherium(sendTokenDto, ethBalance);
      return Response(response, 'Success', 200);
    } catch (error) {
      if(error.code == 'ETIMEDOUT'){
        return ErrorResponse('Error Connection Timeout To Blockchain', 400);
      }
      if(error.error){
        if(error.error.message == 'already known'){
          return ErrorResponse('Your Transaction Already Known', 400);
        }
      } 
      return ErrorResponse('Error Making Transfer Transaction', 400);
    }
  }
}
