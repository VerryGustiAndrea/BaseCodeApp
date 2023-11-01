import { Controller, Get,Req, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, UploadedFiles,  HttpCode, HttpStatus,HttpException} from '@nestjs/common';
import { PaymentService } from '@/services';
import { Payment } from './payment.model';
import { Response, ErrorResponse } from '@/library';
import { json } from 'sequelize';
import { UserAuthGuard } from '@/module/user-auth/user-auth.guard';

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
  InvalidLoginResponse,
  LoginResponse,
  RegisterResponse,
  InvalidRegisterResponse,
  ValidatorError,
  InvalidConfirmationId,
  EmailAddressConfirmed
} from '@/response';
import {
  LoginRequestDto,
  PaymentImage,
  CreatePaymentDto
} from '@/dto';
import { UserPaymentImage } from '@/dto/create-payment';


@ApiTags('payment')
@Controller('payment')
export default class PaymentController {
  constructor(private readonly paymentService: PaymentService,
    
    ) { }


    @Get('/')
    async getAll() {
      const response = await this.paymentService.findAll();
      if (response) {
        return Response(response, 'Success', 200);
      } else {
        return Response(null, 'Data Not Found!', 204);
      }
    }

    @Post('/upload')
    @UseGuards(UserAuthGuard)
    @ApiBearerAuth()
    @UseInterceptors(
      FileFieldsInterceptor([
        { name: 'image', maxCount: 1 },
      ]),
    )
  
    @ApiConsumes('multipart/form-data')
    @ApiBody({
      description: 'user payment create',
      type: CreatePaymentDto,
    })
    @HttpCode(201)
    async uploadProofOfPayment(
      @UploadedFiles() files: UserPaymentImage,
       @Body() params: CreatePaymentDto,
       @Req() req: any,
        ) {
      await this.paymentService.uploadProofOfPayment(files, params.desc, req.user.id);
      return Response({}, 'Payment has been created, we will be check it', 200);
    }

    // @Post('create')
    // @ApiBearerAuth()
    // @UseGuards(UserAuthGuard)
    // @UseInterceptors(
    //   FileFieldsInterceptor([
    //     { name: 'image', maxCount: 1 },
    //   ]),
    // )
    // @ApiConsumes('multipart/form-data')
    // @ApiBody({
    //   description: 'user payment create',
    //   type: CreatePaymentDto,
    // })
    // @HttpCode(201)
    // async uploadFile(
    //   @UploadedFiles() files: UserPaymentImage,
    //   @Body() params: CreatePaymentDto,
    //   // @Req() req: any,
    // ) {
    //    console.log(files);
    //   // console.log('params', params);
    //   await this.paymentService.create(files, params, 1);
    //   return Response({}, 'Payment has been created, we will be check it', 200);
    // }
  

  // @Post('/register')
  // @HttpCode(201)
  // @ApiResponse({
  //   status: 201,
  //   description: 'User created',
  //   type: RegisterResponse,
  // })
  // @ApiResponse({
  //   status: HttpStatus.BAD_REQUEST,
  //   description: 'User Already exist',
  //   type: InvalidRegisterResponse,
  // })
  // @ApiResponse({
  //   status: HttpStatus.UNPROCESSABLE_ENTITY,
  //   description: 'Validations Error',
  //   type: ValidatorError,
  // })
  // async register(@Body() body: RegisterRequestDto) {
  //   const response = await this.authService.register(body, false);
  //   // if (response !== false) {
  //   if (response !== "Email Already Exist" && response
  //     !== "User Name Already Exist") {
  //     const user = JSON.stringify(response);
  //     const userData = JSON.parse(user) as any;
  //     delete userData.password;
  //     return Response({ user: userData }, 'User created', 201);
  //   } else if (response === "Email Already Exist") {
  //     return ErrorResponse('Email Already exist', HttpStatus.BAD_REQUEST);
  //   } else {
  //     return ErrorResponse('User Name Already exist', HttpStatus.BAD_REQUEST);
  //   }
  // }


  // @Post('/login')
  // @ApiResponse({
  //   status: 200,
  //   description: 'Successfully logged in  ',
  //   type: LoginResponse,
  // })
  // @ApiResponse({
  //   status: 400,
  //   description: 'Invalid email or password',
  //   type: InvalidLoginResponse,
  // })
  // @HttpCode(200)
  // async login(@Body() body: LoginRequestDto) {
  //   const response = await this.authService.login(body.email, body.password);
  //   if (response !== false) {
     
  //     return Response(response, 'Successfully Logged in', 200);
  //   } else {
  //     throw new HttpException('Invalid email or password', HttpStatus.BAD_REQUEST);
  //   }
  // }

  // @Get('/confirmation/:id')
  // @HttpCode(200)
  // @ApiResponse({
  //   status: 200,
  //   description: 'Your email address has been confirmed',
  //   type: EmailAddressConfirmed,
  // })
  // @ApiResponse({
  //   status: HttpStatus.BAD_REQUEST,
  //   description: 'Invalid confirmation ID',
  //   type: InvalidConfirmationId,
  // })
  // async confirmation(@Param('id') id: string) {
  //   const response = await this.authService.confirm(id);
  //   if (response.status) {
  //     return Response({}, response.message, 200);
  //   } else {
  //     return ErrorResponse(response.message, HttpStatus.BAD_REQUEST);
  //   }
  // }


  // @Get(':id')
  // async findOne(@Param('id') id: string) {
  //   const response = await this.userService.findOne(+id);
  //   if (response !== false) {
  //     return Response(response, 'Success', 200);
  //   } else {
  //     return Response(null, 'Data Not Found!', 204);
  //   }
  // }

  // @Get('')
  // async getAllUser() {
  //   const response = await this.userService.findAll();
  //   if (response) {
  //     return Response(response, 'Success', 200);
  //   } else {
  //     return Response(null, 'Data Not Found!', 204);
  //   }
  // }

  // @Delete(':id')
  // async remove(@Param('id') id: number) {
  //   const execute = await this.userService.remove(+id);
  //   if (execute == false) {
  //     return ErrorResponse('Error Delete Data', 500);
  //   } else if (execute == true) {
  //     return Response(null, 'Successfully Deleted', 201);
  //   }
  // }
}
