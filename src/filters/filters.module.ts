import { Module } from '@nestjs/common';
import { FiltersService } from './filters.service';
import { FiltersController } from './filters.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { FiltersModel, FiltersModelSchema } from './filters.model';
import { ProductService } from 'src/product/product.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: FiltersModel.name,
        schema: FiltersModelSchema,
      },
    ]),
  ],
  providers: [FiltersService],
  controllers: [FiltersController],
  exports: [FiltersService],
})
export class FiltersModule {}
