import { IsNumber, IsString, Min } from 'class-validator';

export class AddToCardDto {
  @IsString()
  name: string;
  @IsString()
  price: string;
  @IsString()
  color: string;
  @IsString()
  size: string;
  @Min(1)
  @IsNumber()
  count: number;
}
