import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from 'src/common/enums/order-status';
import { IsEnum } from 'class-validator';

export class UpdateOrderDto {
  @ApiProperty({
    enum: OrderStatus,
    example: OrderStatus.PENDING,
    required: false,
  })
  @IsEnum(OrderStatus)
  status?: OrderStatus;
}
