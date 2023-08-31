import { Module, forwardRef } from '@nestjs/common';
import { CartService } from '@/services';
import { CartController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { Cart } from './cart.model';
import { InvoiceModule, ItemModule, UserModule} from '@/modules'
@Module({
  imports: [SequelizeModule.forFeature([Cart]),
  forwardRef(() => UserModule),
  forwardRef(() => ItemModule),
  forwardRef(() => InvoiceModule),
 
],
  controllers: [CartController],
  providers: [CartService],
  exports: [CartService],
})
export default class CartModule { }
