// product.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { ProductModel, ProductModelSchema } from './product.model';
import { FilesService } from '../files/files.service';
import { FiltersModule } from '../filters/filters.module'; // ← імпортуємо модуль

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ProductModel.name, schema: ProductModelSchema },
    ]),
    FiltersModule,
  ],
  controllers: [ProductController],
  providers: [ProductService, FilesService],
})
export class ProductModule {}
