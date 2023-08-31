import { Module, forwardRef } from '@nestjs/common';
import { UserService } from '@/services';
import { UserController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model';
import { CartModule, InvoiceModule, ItemModule, AuthModule} from '@/modules'
@Module({
  imports: [SequelizeModule.forFeature([User]),
  forwardRef(() => CartModule),
  forwardRef(() => ItemModule),
  forwardRef(() => InvoiceModule),  
  forwardRef(() => AuthModule)
],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export default class UserModule { }
