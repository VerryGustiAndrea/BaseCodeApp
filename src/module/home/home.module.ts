import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Home } from './home.model';
import { HomeController } from '@/controllers';
import { HomeService } from '@/services';

@Module({
  imports: [
    SequelizeModule.forFeature([Home]),
  ],
  controllers: [HomeController],
  providers: [HomeService],
  exports: [HomeService],
})
export default class HomeModule {}