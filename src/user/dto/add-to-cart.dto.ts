import { IsNumber, IsString, Min } from 'class-validator';
import { Types } from 'mongoose';

export class AddToCardDto {
  productId: Types.ObjectId;
  @IsString()
  img: string;
  @IsString()
  name: string;
  @IsString()
  price: string;
  @IsNumber()
  count: number;
  @IsString()
  color: string;
  @IsString()
  size: string;
}
