import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CreateQRCodeDto {
  @ApiProperty({ example: 1, description: 'Room ID' })
  @IsNumber()
  roomId: number;
}
