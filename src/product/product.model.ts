import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductModelDocument = HydratedDocument<ProductModel>;

@Schema({ timestamps: true })
export class ProductModel {
  @Prop()
  images: string[];
  @Prop()
  name: string;
  @Prop()
  price: number;
  @Prop()
  color: string;
  @Prop({ required: true })
  size: string;
  @Prop()
  descr: string;
  @Prop()
  details: string;
  @Prop()
  delivery: string;
}

export const ProductModelSchema = SchemaFactory.createForClass(ProductModel);
