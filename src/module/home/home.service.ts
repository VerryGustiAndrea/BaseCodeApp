import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Home } from './home.model';
import { Op } from 'sequelize';
import { CreateHomeDto } from '@/dto';


@Injectable()
export default class HomeService {
  constructor(
    @InjectModel(Home)
    private homeModel: typeof Home
  ) {}




  async createHome(
    payload: CreateHomeDto,
    images: Express.Multer.File[],
  ) {
    // ambil nama file → gabung pakai separator |
    const imageNames = images.map((file) => file.filename);
    const imageString = imageNames.join('|');

    const home = await this.homeModel.create({
      ...payload,
      image: imageString,
    });

    return home;
  }

  async searchHome({
    keyword,
    page,
    limit,
  }: {
    keyword?: string;
    page: number;
    limit: number;
  }) {
    const offset = (page - 1) * limit;

    return this.homeModel.findAndCountAll({
      where: keyword
        ? {
            [Op.or]: [
              { name: { [Op.like]: `%${keyword}%` } },
              { address: { [Op.like]: `%${keyword}%` } },
            ],
          }
        : {},
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });
  }
}