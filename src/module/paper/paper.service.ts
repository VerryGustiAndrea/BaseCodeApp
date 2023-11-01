
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { RegisterRequest } from '../../../interfaces';
import { Paper } from './paper.model';
import { FindAttributeOptions } from 'sequelize';
import * as randomstring from 'randomstring';
import { MailerService } from '@nestjs-modules/mailer';
import { UserPaperFile } from '@/dto/create-paper.dto';
import * as fs from 'fs'

@Injectable()
export default class PaperService {
  constructor(
    @InjectModel(Paper)
    private paperModel: typeof Paper,
    public readonly mailerService: MailerService,
  ) { }



  async findOneByEmail(
    email: string,
    attributes: FindAttributeOptions,
  ): Promise<Paper | null> {
    return await this.paperModel.findOne({
      where: { email },
      attributes,
    });
  }

  async findByIdUser(id: number, attributes: FindAttributeOptions,) {
    return await this.paperModel.findOne({
      where: { id: id }, attributes
    });
  }

  async findByConfirmationId(confirmationId: string): Promise<Paper> {
    return await this.paperModel.findOne({ where: { confirmationId } });
  }

  async findAll(): Promise<Paper[]> {
    return this.paperModel.findAll();
  }

  async   getPresenterPaper( id : number): Promise<Paper[]> {
    return this.paperModel.findAll({where:{userId:id}});
  }

  async findOne(id: number): Promise<Paper | false> {
    const response = await this.paperModel.findOne({ where: { id: id } });
    if (response) {
      return response
    } else {
      return false
    }
  }
  
  
  async uploadPaper(files: UserPaperFile, desc: string, userId: number, 
    ): Promise<any> {

        console.log(files.file[0])
        const imageProofOfPayment = files.file[0]
  
  
        if (imageProofOfPayment.mimetype.search('application/pdf') === -1) {
          throw new HttpException('image must be an image', HttpStatus.BAD_REQUEST);
        }
        if (imageProofOfPayment.buffer.byteLength > 5e6) {
          throw new HttpException('image must be lower than 6Mb', HttpStatus.BAD_REQUEST);
        }
        let paper = new this.paperModel({
          userId: userId,
          desc: desc,
          image: '',
          status: 'pending',
        })
        if (process.env.SERVER_OS === "WINDOWS") {
          //windows
          const paperPath = `images\\paper\\paper_${userId
            }_${Date.now()}.pdf`;
          console.log(`${process.cwd()}\\${paperPath}`)
          fs.writeFileSync(
            `${process.cwd()}\\${paperPath}`,
            imageProofOfPayment.buffer,
          );
          paper.file=paperPath
  
        } else {
          //linux
          const paperPath = `images/paper/paper_${userId
            }_${Date.now()}.pdf`;
          fs.writeFileSync(
            `${process.env.PWD}/${paperPath}`,
            imageProofOfPayment.buffer,
          );
          paper.file=paperPath
        }

        paper = await paper.save();
    }

  // async create(
  //   param: RegisterRequest
  // ): Promise<Paper> {
   


  //   const createdUser = new this.paymentModel({
  //     name: param.name,
  //     email: param.email,
  //     password: param.password,
  //     role: param.role,
  //     confirmationId: randomstring.generate({
  //       length: 45,
  //       charset: 'alphabetic',
  //     }),
  //     dateConfirmed: null
  //   });
  //   const user = await createdUser.save();
  //   this.mailerService
  //   .sendMail({
  //     to: user.email,
  //     from: process.env.SMPT_NOREPLY,
  //     subject: 'Please confirm your email address',
  //     template: './account-confirmation',
  //     context: {
  //       // Data to be sent to template engine.
  //       user: user,
  //       link: `http://FRONTENDURL/user/confirmation/${user.confirmationId}}`,
  //     },
  //   })
  //   .catch((err) => Logger.error(err, 'emailError'));
  //   return user;
  // }



  async remove(id: number) {

    try {
      const execute = await this.paperModel.destroy({ where: { id: id } })
      console.log(execute)
      return true
    } catch (error) {
      return false
    }
    // return `This action removes a #${id} menu`;
  }
}
