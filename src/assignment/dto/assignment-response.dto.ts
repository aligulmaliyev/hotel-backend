import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class AssignmentResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  roomId: number;

  @ApiProperty()
  @Expose()
  waiterId: number;

  @ApiProperty()
  @Expose()
  hotelId: number;

  @ApiProperty()
  @Expose()
  orderId: number;

  @ApiProperty()
  @Expose()
  startDate: Date;

  @ApiProperty({ required: false })
  @Expose()
  endDate?: Date;
}
