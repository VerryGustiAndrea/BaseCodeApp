import { Module, forwardRef } from '@nestjs/common';
import { InvoiceService } from '@/services';
import { InvoiceController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
import { Invoice } from './invoice.model';
import { CartModule, ItemModule, UserModule} from '@/modules'

@Module({
  imports: [SequelizeModule.forFeature([Invoice]),
  forwardRef(() => UserModule),
  forwardRef(() => ItemModule),
  forwardRef(() => CartModule),
],
  controllers: [InvoiceController],
  providers: [InvoiceService],
  exports: [InvoiceService],
})
export default class InvoiceModule { }
