import { ApiProperty } from '@nestjs/swagger';
import { PaymentType } from 'src/common/enums/payment-type.enum';

export class RoomSalesLastUsageDto {
  @ApiProperty({ type: Date })
  startTime: Date;

  @ApiProperty({ type: Date, nullable: true })
  endTime?: Date | null;

  @ApiProperty()
  roomPrice: number;

  @ApiProperty()
  discount: number;

  @ApiProperty()
  totalPrice: number;

  @ApiProperty({ enum: PaymentType, required: false, nullable: true })
  paymentType?: PaymentType | null;
}

export class RoomSalesDto {
  @ApiProperty()
  roomNumber: string;

  @ApiProperty()
  floor: number;

  @ApiProperty()
  type: string;

  @ApiProperty({ enum: ['available', 'occupied', 'cleaning', 'maintenance', 'reserved'] })
  status: string;

  @ApiProperty({ type: RoomSalesLastUsageDto, nullable: true, required: false })
  lastUsage?: RoomSalesLastUsageDto;
}

export class OrderItemDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  price: number;
}

export class OrderDto {
  @ApiProperty()
  orderNumber: string; // ✅ FIX

  @ApiProperty({ enum: PaymentType, required: false, nullable: true })
  paymentType?: PaymentType | null; // ✅ ADDED

  @ApiProperty({ type: [OrderItemDto] })
  items: OrderItemDto[];

  @ApiProperty()
  totalPrice: number;
}

export class RoomExtrasDto {
  @ApiProperty()
  title: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  isDamage: boolean;
}

export class SalesReportDto {
  @ApiProperty()
  totalRevenue: number;

  @ApiProperty()
  totalDiscounts: number;

  @ApiProperty({ type: [RoomSalesDto] })
  rooms: RoomSalesDto[];

  @ApiProperty({ type: [OrderDto] })
  orders: OrderDto[];

  @ApiProperty({ type: [RoomExtrasDto] })
  extras: RoomExtrasDto[];
}
