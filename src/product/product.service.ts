import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ProductModel, ProductModelDocument } from './product.model';
import { Model, Types } from 'mongoose';
import { CreateProductDto } from './dto/create-product.sto';
import { ProductFilterDto } from './dto/product-filter.dto';
import { compare } from 'bcryptjs';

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

  async alsoLikeProducts(id: string, limit: number, size: string) {
    const products = await this.productModel
      .find({ size })
      .sort({ createdAt: -1 })
      .limit(limit + 1)
      .exec();
    return {
      data: products.filter((item) => item._id.toString() !== id.toString()),
    };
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

  async findProductImages(offset: number, limit: number) {
    const products = await this.productModel
      .find()
      .skip(offset)
      .limit(limit)
      .exec();

    const res: any = products.map((item) => {
      return `http://localhost:3000/uploads/${item.images[0]}`;
    });
    return {
      result: res,
    };
  }

  async getRandomProducts(limit: number) {
    const products = await this.productModel.aggregate([
      { $sample: { size: limit } },
    ]);
    return {
      data: products,
      total: products.length,
    };
  }

  async updateProduct(
    id: string,
    dto: CreateProductDto,
  ): Promise<ProductModelDocument | null> {
    return this.productModel.findByIdAndUpdate(id, dto, { new: true }).exec();
  }

  async updateProductPrice(id: string, dto: ProductFilterDto) {
    return this.productModel.findByIdAndUpdate(
      id,
      { price: dto.price },
      { new: true },
    );
  }
}
