import { ApiProperty } from '@nestjs/swagger';
import { PaymentType } from 'src/common/enums/payment-type.enum';

export class RoomReportLastUsageDto {
  @ApiProperty({ type: String, description: 'Start time of last usage' })
  startTime: Date;

  @ApiProperty({
    type: String,
    description: 'End time of last usage',
    required: false,
    nullable: true,
  })
  endTime?: Date | null;

  @ApiProperty({
    type: Number,
    description: 'Total price of last usage',
    required: false,
  })
  totalPrice?: number;

  @ApiProperty({ enum: PaymentType, required: false, nullable: true })
  paymentType?: PaymentType | null;
}

export class RoomDetailDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String })
  number: string;

  @ApiProperty({ type: Number, required: false })
  floor?: number;

  @ApiProperty({ type: String, required: false })
  type?: string;

  @ApiProperty({
    enum: ['available', 'occupied', 'cleaning', 'maintenance', 'reserved'],
  })
  status: string;

  @ApiProperty({ type: RoomReportLastUsageDto, required: false })
  lastUsage?: RoomReportLastUsageDto;
}

export class RoomReportDto {
  @ApiProperty({ type: Number })
  totalRooms: number;

  @ApiProperty({ type: Number })
  availableRooms: number;

  @ApiProperty({ type: Number })
  occupiedRooms: number;

  @ApiProperty({ type: Number })
  cleaningRooms: number;

  @ApiProperty({ type: Number })
  maintenanceRooms: number;

  @ApiProperty({ type: Number })
  reservedRooms: number;

  @ApiProperty({ type: Number })
  totalRevenue: number;

  @ApiProperty({ type: String, required: false })
  mostUsedRoomType?: string;

  @ApiProperty({ type: Number, required: false })
  mostUsedRoomCount?: number;

  @ApiProperty({ type: Number, required: false })
  occupancyRate: number;

  @ApiProperty({ type: [RoomDetailDto], required: false })
  rooms?: RoomDetailDto[];
}
