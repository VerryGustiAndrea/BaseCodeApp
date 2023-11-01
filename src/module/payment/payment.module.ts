import { Module, forwardRef } from '@nestjs/common';
import { PaymentService } from '@/services';
import { PaymentController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { Payment } from './payment.model';
import {  AuthModule, PaperModule, UserModule} from '@/modules'
import { User } from '../user/user.model';
import { Paper } from '../paper/paper.model';
@Module({
  imports: [SequelizeModule.forFeature([Payment]),
  forwardRef(() => UserModule),
  forwardRef(() => PaperModule),
],
  controllers: [PaymentController],
  providers: [PaymentService],
  exports: [PaymentService],
})
export default class PaymentModule { }
