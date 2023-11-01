import { Module, forwardRef } from '@nestjs/common';
import { PaperService } from '@/services';
import { PaperController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { Paper } from './paper.model';
import {  AuthModule, PaymentModule, UserModule} from '@/modules'
import { Payment } from '../payment/payment.model';
import { User } from '../user/user.model';
@Module({
  imports: [SequelizeModule.forFeature([Paper]),
  forwardRef(() => PaymentModule),
  forwardRef(() => UserModule),
],
  controllers: [PaperController],
  providers: [PaperService],
  exports: [PaperService],
})
export default class PaperModule { }
