import {
  Controller,
  Post,
  Get,
  Body,
  UploadedFiles,
  UseInterceptors,
  HttpStatus,
  Query
} from '@nestjs/common';
import {
  ApiTags,
  ApiConsumes,
  ApiBody,
  ApiOperation,
  ApiQuery
} from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { HomeService } from '@/services';
import { CreateHomeDto } from '@/dto';
import { Response, ErrorResponse } from '@/library';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { plainToClass } from 'class-transformer';
import { HomeResponseDto } from '@/dto';

@ApiTags('home')
@Controller('homes')
export default class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Post()
  @ApiOperation({ summary: 'Create home with multiple images' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor(
      [{ name: 'images', maxCount: 10 }],
      {
        storage: diskStorage({
          destination: './uploads/home',
          filename: (req, file, callback) => {
            const uniqueName =
              Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            callback(null, `home-${uniqueName}${ext}`);
          },
        }),
        fileFilter: (req, file, callback) => {
          if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
            return callback(
              new Error('Only image files are allowed'),
              false,
            );
          }
          callback(null, true);
        },
        limits: {
          fileSize: 5 * 1024 * 1024, // 5MB
        },
      },
    ),
  )
  @ApiBody({
    description: 'Create home',
    type: CreateHomeDto,
  })
  async createHome(
    @UploadedFiles()
    files: {
      images?: Express.Multer.File[];
    },
    @Body() body: CreateHomeDto,
  ) {
    if (!files?.images || files.images.length === 0) {
      return ErrorResponse('Image is required', HttpStatus.BAD_REQUEST);
    }
  
    const result = await this.homeService.createHome(body, files.images);
    return Response(result, 'Home created successfully', HttpStatus.CREATED);
  }




  @Get('/search')
  @ApiOperation({ summary: 'Search home by name or address with pagination' })
  @ApiQuery({ name: 'q', required: false, description: 'Search keyword' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async search(
    @Query('q') q: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10
  ) {
    page = Number(page);
    limit = Number(limit);

    const result = await this.homeService.searchHome({
      keyword: q,
      page,
      limit,
    });

    if (!result || result.rows.length === 0) {
      return Response([], 'Data Not Found', 204);
    }

  // 🔥 TRANSFORM DI SINI
  const data = plainToClass(HomeResponseDto, result.rows, {
    excludeExtraneousValues: true,
  });

  return Response(
    {
      data,
      meta: {
        total: result.count,
        page,
        limit,
        totalPage: Math.ceil(result.count / limit),
      },
    },
    'Success',
    HttpStatus.OK,
  );
  }
}