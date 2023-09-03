import { Injectable, Param, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { RegisterRequest } from '../../../interfaces';
import { User } from './user.model';
import { FindAttributeOptions } from 'sequelize';
import * as randomstring from 'randomstring';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export default class UserService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
    public readonly mailerService: MailerService,
  ) { }



  async findOneByEmail(
    email: string,
    attributes: FindAttributeOptions,
  ): Promise<User | null> {
    return await this.userModel.findOne({
      where: { email },
      attributes,
    });
  }

  async findByIdUser(id: number, attributes: FindAttributeOptions,) {
    return await this.userModel.findOne({
      where: { id: id }, attributes
    });
  }

  async findByConfirmationId(confirmationId: string): Promise<User> {
    return await this.userModel.findOne({ where: { confirmationId } });
  }

  async findAll(): Promise<User[]> {
    return this.userModel.findAll();
  }

  async findOne(id: number): Promise<User | false> {
    const response = await this.userModel.findOne({ where: { id: id } });
    if (response) {
      return response
    } else {
      return false
    }
  }

  async create(
    param: RegisterRequest
  ): Promise<User> {
   


    const createdUser = new this.userModel({
      name: param.name,
      email: param.email,
      password: param.password,
      address: param.address,
      confirmationId: randomstring.generate({
        length: 45,
        charset: 'alphabetic',
      }),
      dateConfirmed: null
    });
    const user = await createdUser.save();
    this.mailerService
    .sendMail({
      to: user.email,
      from: process.env.SMPT_NOREPLY,
      subject: 'Please confirm your email address',
      template: './account-confirmation',
      context: {
        // Data to be sent to template engine.
        user: user,
        link: `http://FRONTENDURL/user/confirmation/${user.confirmationId}}`,
      },
    })
    .catch((err) => Logger.error(err, 'emailError'));
    return user;
  }



  async remove(id: number) {

    try {
      const execute = await this.userModel.destroy({ where: { id: id } })
      console.log(execute)
      return true
    } catch (error) {
      return false
    }
    // return `This action removes a #${id} menu`;
  }
}
