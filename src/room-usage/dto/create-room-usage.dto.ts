import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsEnum, IsString } from 'class-validator';
import { RoomUsageType } from 'src/common/enums/room-usage-type.enum';

export class CreateRoomUsageDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  roomId: number;

  @ApiProperty({ enum: RoomUsageType })
  @IsEnum(RoomUsageType)
  usageType: RoomUsageType;

  @ApiProperty({ example: '2025-12-21T14:00:00Z' })
  @IsString()
  startTime: string;

  @ApiProperty({
    example: '2025-12-23T12:00:00Z',
    required: false,
  })
  @IsOptional()
  @IsString()
  endTime?: string;

  @ApiProperty({ example: 30 })
  @IsNumber()
  roomPrice: number;

  @ApiProperty({ example: 0, required: false })
  @IsOptional()
  @IsNumber()
  discount?: number;

  @ApiProperty({ example: 'John' })
  @IsOptional()
  firstName?: string;

  @ApiProperty({ example: 'Doe' })
  @IsOptional()
  lastName?: string;

  @ApiProperty({ example: 'AZE12345678', required: false })
  @IsOptional()
  finCode?: string;

  @ApiProperty({ example: '+994501234567', required: false })
  @IsOptional()
  phone?: string;

  @ApiProperty({
    example: 'Booked via Booking.com',
    required: false,
  })
  @IsOptional()
  @IsString()
  source?: string;
}
