import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from 'src/common/enums/order-status';
import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { OrderItemResponseDto } from './order-item-response.dto';

export class OrderResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  orderNumber: string;

  @ApiProperty({ example: 'Ali Aliyev' })
  @Expose()
  waiterName: string;

  @ApiProperty({ enum: OrderStatus })
  @Expose()
  status: OrderStatus;

  @ApiProperty()
  @Expose()
  totalPrice: number;

  @ApiProperty()
  @Expose()
  roomNumber: number;

  @ApiProperty({ type: [OrderItemResponseDto] })
  @Type(() => OrderItemResponseDto)
  @ValidateNested({ each: true })
  @Expose()
  items: OrderItemResponseDto[];

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
