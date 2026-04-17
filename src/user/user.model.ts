import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserModelDocument = HydratedDocument<UserModel>;

@Schema()
export class CartItem {
  @Prop()
  productId: Types.ObjectId;
  @Prop()
  imgs: string[];
  @Prop()
  name: string;
  @Prop()
  price: string;
  @Prop()
  count: number;
}

@Schema()
export class productItems {
  @Prop()
  img: string[];
  productId: Types.ObjectId;
}

@Schema({ timestamps: true })
export class UserModel {
  @Prop({ unique: true })
  email: string;
  @Prop()
  passwordHash: string;
  @Prop({ default: 'user' })
  role: string;
  @Prop({ type: [CartItem], default: [] })
  cart: CartItem[];
  @Prop({ type: [productItems], default: [] })
  lastViewed: productItems[];
}

export const UserModelSchema = SchemaFactory.createForClass(UserModel);
