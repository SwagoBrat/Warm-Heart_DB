import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ProductModel, ProductModelDocument } from './product.model';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.sto';
import { ProductFilterDto } from './dto/product-filter.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(ProductModel.name)
    private readonly productModel: Model<ProductModelDocument>,
  ) {}

  async create(dto: CreateProductDto, images: string[]) {
    return this.productModel.create({
      ...dto,
      images,
    });
  }

  async findAll(
    offset: number = 0,
    limit: number = 10,
    filterDto: ProductFilterDto,
  ) {
    const filterQuery: any = {};

    if (filterDto.price !== undefined) {
      filterQuery.price = filterDto.price;
    }
    if (filterDto.size) {
      filterQuery.size = filterDto.size;
    }
    if (filterDto.color) {
      filterQuery.color = filterDto.color;
    }

    const [data, total] = await Promise.all([
      this.productModel
        .find(filterQuery)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .exec(),
      this.productModel.countDocuments(filterQuery).exec(),
    ]);

    return { data, total, offset, limit };
  }

  async findProductById(id: string): Promise<ProductModelDocument | null> {
    return this.productModel.findById(id).exec();
  }

  async deleteProductById(id: string): Promise<ProductModelDocument | null> {
    return this.productModel.findByIdAndDelete(id).exec();
  }

  async updateProduct(
    id: string,
    dto: CreateProductDto,
  ): Promise<ProductModelDocument | null> {
    return this.productModel.findByIdAndUpdate(id, dto, { new: true }).exec();
  }
}
