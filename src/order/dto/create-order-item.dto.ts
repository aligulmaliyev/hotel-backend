import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Size } from 'src/product/entities/size.entity';

export class CreateOrderItemDto {
  @ApiProperty({ example: 3, description: 'Product ID' })
  @IsNumber()
  @IsNotEmpty()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity of the product' })
  @IsNumber()
  quantity: number;

  @ApiProperty({ example: 1, description: 'Size of the product' })
  @IsNumber()
  size: number;

  @ApiProperty({ example: 'non-spicy', description: 'Spicy of the product' })
  @IsString()
  spicy: string;

  @ApiProperty({ example: 'Zəhmət olmasa az duzlu olsun', required: false })
  @IsOptional()
  note?: string;

  @ApiProperty({
    example: [1, 2],
    description: 'Selected addon IDs',
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  addonIds?: number[];
}
