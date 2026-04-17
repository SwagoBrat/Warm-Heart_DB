import {
  Controller,
  Post,
  Get,
  Delete,
  Patch,
  Param,
  Query,
  UseInterceptors,
  UploadedFiles,
  Body,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CreateProductDto } from './dto/create-product.sto';
import { ProductService } from './product.service';
import { FilesService } from '../files/files.service';
import { ImageUrlInterceptor } from '../interceptors/img-url.interceptor';
import { AdminGuard } from 'src/guards/admin.guard';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { ProductFilterDto } from './dto/product-filter.dto';
import { FiltersService } from 'src/filters/filters.service';

@Controller('products')
@UseInterceptors(ImageUrlInterceptor)
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly filesService: FilesService,
    private readonly filtersService: FiltersService,
  ) {}

  @Post('create')
  // @UseGuards(JwtAuthGuard, AdminGuard)
  @UseInterceptors(FilesInterceptor('images', 10))
  async create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: CreateProductDto,
  ) {
    const savedFiles = files?.length
      ? await this.filesService.saveFiles(files)
      : [];
    const imageNames = savedFiles.map((file) => file.url);

    if (dto.price !== undefined) {
      await this.filtersService.addPriceIfNotExist(dto.price);
    }

    if (dto.color !== undefined) {
      await this.filtersService.addColorIfNotExist(dto.color);
    }

    if (dto.size !== undefined) {
      await this.filtersService.addSizeIdNotExist(dto.size);
    }

    return this.productService.create(dto, imageNames);
  }

  @Get()
  async findAll(
    @Query('offset') offset: number = 0,
    @Query('limit') limit: number = 10,
    @Query('price') price?: string,
    @Query('size') size?: string,
    @Query('color') color?: string,
  ) {
    const filterDto = {
      price: price !== undefined ? Number(price) : undefined,
      size,
      color,
    };
    return this.productService.findAll(offset, limit, filterDto);
  }

  @Get('getById/:id')
  async findProductById(@Param('id') id: string) {
    return this.productService.findProductById(id);
  }

  @HttpCode(200)
  @Delete('deleteById/:id')
  async deleteProductById(@Param('id') id: string) {
    return this.productService.deleteProductById(id);
  }

  @HttpCode(200)
  @Patch('updateById/:id')
  @UseInterceptors(FilesInterceptor('images', 10))
  async updateProduct(
    @Param('id') id: string,
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: CreateProductDto,
  ) {
    let imageNames: string[] | undefined;

    if (files && files.length > 0) {
      const savedFiles = await this.filesService.saveFiles(files);
      imageNames = savedFiles.map((file) => file.url);
    }

    if (imageNames) {
      return this.productService.updateProduct(id, {
        ...dto,
        images: imageNames,
      } as any);
    }

    return this.productService.updateProduct(id, dto);
  }
}
