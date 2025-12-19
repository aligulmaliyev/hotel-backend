import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SingleOrderItemResponseDto {
  @ApiProperty({ example: 2, description: 'ID' })
  @Expose()
  id: number;

  @ApiProperty({ example: 3, description: 'Product ID' })
  @Expose()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity of the product' })
  @Expose()
  quantity: number;

  @ApiProperty({ example: 'Toyuq' })
  @Expose()
  name: string;

  @ApiProperty({ example: 2, description: 'Price' })
  @Expose()
  price: number;

  @ApiProperty({ example: 2, description: 'Total price' })
  @Expose()
  totalPrice: number;

  @ApiProperty({ example: ['Soğan', 'Sumaq'] })
  @Expose()
  addons: string[];

  @ApiProperty({ example: 'Yaxşı bişmiş' })
  @Expose()
  note: string;

  @ApiProperty({ example: 'acılı' })
  @Expose()
  spicy: string;

  @ApiProperty({ example: 'Böyük' })
  @Expose()
  size: string;
}
