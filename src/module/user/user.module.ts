import { Module, forwardRef } from '@nestjs/common';
import { UserService } from '@/services';
import { UserController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model';
import {  AuthModule, PaperModule, PaymentModule} from '@/modules'
@Module({
  imports: [SequelizeModule.forFeature([User]),
  forwardRef(() => AuthModule),
  forwardRef(() => PaperModule),
  forwardRef(() => PaymentModule)
],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export default class UserModule { }
