import { Module , forwardRef} from '@nestjs/common';
import { ItemService } from '@/services';
import { ItemController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { Item } from './item.model';
import { CartModule, InvoiceModule, UserModule, } from '@/modules';

@Module({
  imports: [SequelizeModule.forFeature([Item]),
  forwardRef(() => CartModule),
  forwardRef(() => UserModule),
  forwardRef(() => InvoiceModule)
],
  controllers: [ItemController],
  providers: [ItemService],
  exports: [ItemService],
})
export default class ItemModule { }
