import { Type } from 'class-transformer';
import { IsArray, IsNumber, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;
  @Type(() => Number)
  @IsNumber()
  price: number;
  @IsString()
  color: string;
  @IsString()
  size: string;
  @IsString()
  descr: string;
  @IsString()
  details: string;
  @IsString()
  delivery: string;
}
