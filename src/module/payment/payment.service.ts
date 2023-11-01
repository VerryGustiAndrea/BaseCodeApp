
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { RegisterRequest } from '../../../interfaces';
import { Payment } from './payment.model';
import { FindAttributeOptions } from 'sequelize';
import * as randomstring from 'randomstring';
import { MailerService } from '@nestjs-modules/mailer';
import { CreatePaymentDto, PaymentImage } from '@/dto';
import { UserPaymentImage } from '@/dto/create-payment';
import * as fs from 'fs'
@Injectable()
export default class PaymentService {
  constructor(
    @InjectModel(Payment)
    private paymentModel: typeof Payment,
    public readonly mailerService: MailerService,
  ) { }



  async findOneByEmail(
    email: string,
    attributes: FindAttributeOptions,
  ): Promise<Payment | null> {
    return await this.paymentModel.findOne({
      where: { email },
      attributes,
    });
  }

  async   findByIdUser(id: number, attributes: FindAttributeOptions,) {
    return await this.paymentModel.findOne({
      where: { userId: id }, attributes
    });
  }

  async   checkPaymentSuccess(id: number, attributes: FindAttributeOptions,) {
    return await this.paymentModel.findOne({
      where: { userId: id , status: 'approved'}, attributes
    });
  }

  async findByConfirmationId(confirmationId: string): Promise<Payment> {
    return await this.paymentModel.findOne({ where: { confirmationId } });
  }

  async findAll(): Promise<Payment[]> {
    return this.paymentModel.findAll();
  }

  async findOne(id: number): Promise<Payment | false> {
    const response = await this.paymentModel.findOne({ where: { id: id } });
    if (response) {
      return response
    } else {
      return false
    }
  }

  async uploadProofOfPayment(files: UserPaymentImage, name: string, userId: number, 
    ): Promise<any> {

        console.log(files.image[0])
        const imageProofOfPayment = files.image[0]
  
  
        if (imageProofOfPayment.mimetype.search('image/') === -1) {
          throw new HttpException('image must be an image', HttpStatus.BAD_REQUEST);
        }
        if (imageProofOfPayment.buffer.byteLength > 5e6) {
          throw new HttpException('image must be lower than 6Mb', HttpStatus.BAD_REQUEST);
        }
        let payment = new this.paymentModel({
          userId: userId,
          name: name,
          image: '',
          status: 'pending',
        })
        if (process.env.SERVER_OS === "WINDOWS") {
          //windows
          const imagePath = `images\\imageProofOfPayment\\proofOfPayment_${userId
            }_${Date.now()}.png`;
          console.log(`${process.cwd()}\\${imagePath}`)
          fs.writeFileSync(
            `${process.cwd()}\\${imagePath}`,
            imageProofOfPayment.buffer,
          );
          payment.image=imagePath
  
        } else {
          //linux
          console.log("linux")
          const imagePath = `images/imageProofOfPayment/proofOfPayment_${userId
            }_${Date.now()}.png`;
          fs.writeFileSync(
            `${process.env.PWD}/${imagePath}`,
            imageProofOfPayment.buffer,
          );
          payment.image=imagePath
        }

        payment = await payment.save();
    }







  async remove(id: number) {

    try {
      const execute = await this.paymentModel.destroy({ where: { id: id } })
      console.log(execute)
      return true
    } catch (error) {
      return false
    }
    // return `This action removes a #${id} menu`;
  }
}
