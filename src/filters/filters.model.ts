import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type FilterModelDocument = HydratedDocument<FiltersModel>;

@Schema()
export class FiltersModel {
  @Prop({
    type: {
      price: [{ type: Number }],
      size: [{ type: String }],
      color: [{ type: String }],
    },
    default: {
      price: [],
      size: [],
      color: [],
    },
  })
  filters: {
    price: number[];
    size: string[];
    color: string[];
  };
}

export const FiltersModelSchema = SchemaFactory.createForClass(FiltersModel);
