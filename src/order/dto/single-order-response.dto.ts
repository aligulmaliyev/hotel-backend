import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from 'src/common/enums/order-status';
import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { SingleOrderItemResponseDto } from './single-order-item-response.dto';

export class SingleOrderResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  orderNumber: string;

  @ApiProperty()
  @Expose()
  waiterName: string;

  @ApiProperty()
  @Expose()
  waiterId: string;
  
  @ApiProperty({ enum: OrderStatus })
  @Expose()
  status: OrderStatus;

  @ApiProperty()
  @Expose()
  totalPrice: number;

  @ApiProperty()
  @Expose()
  roomNumber: number;

  @ApiProperty({ type: [SingleOrderItemResponseDto] })
  @Type(() => SingleOrderItemResponseDto)
  @ValidateNested({ each: true })
  @Expose()
  items: SingleOrderItemResponseDto[];

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
