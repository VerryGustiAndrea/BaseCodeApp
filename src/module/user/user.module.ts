import { Module, forwardRef } from '@nestjs/common';
import { UserService } from '@/services';
import { UserController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model';
import {  AuthModule} from '@/modules'
@Module({
  imports: [SequelizeModule.forFeature([User]),
  forwardRef(() => AuthModule)
],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export default class UserModule { }
