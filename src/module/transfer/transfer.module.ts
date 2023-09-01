import { Module , forwardRef} from '@nestjs/common';
import { TransferService } from '@/services';
import { TransferController } from '@/controllers';
import { SequelizeModule } from '@nestjs/sequelize';
// import { Item } from './item.model';
import { CartModule, InvoiceModule, UserModule, } from '@/modules';

@Module({
  imports: [
  // SequelizeModule.forFeature([Item]),
],
  controllers: [TransferController],
  providers: [TransferService],
  exports: [TransferService],
})
export default class TransferModule { }
