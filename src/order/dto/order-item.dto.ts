import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class OrderItemDto {
  @ApiProperty({ example: 3, description: 'Product ID' })
  @IsNumber()
  @IsNotEmpty()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity of the product' })
  @IsNumber()
  quantity: number;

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
