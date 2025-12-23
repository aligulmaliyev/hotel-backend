import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CheckinReservationDto {
  @ApiProperty({
    example: 12,
    description: 'Rezervasiya olunan otağın ID-si',
  })
  @IsNumber()
  roomId: number;
}
