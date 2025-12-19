import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class OrderItemResponseDto {
  @ApiProperty({ example: 2, description: 'ID' })
  @Expose()
  id: number;

  @ApiProperty({ example: 3, description: 'Product ID' })
  @Expose()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity of the product' })
  @Expose()
  quantity: number;

  @ApiProperty({ example: 'Toyuq', required: false })
  @Expose()
  name: string;
}
