import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';
import { Optional } from '@nestjs/common';
import { Type } from 'class-transformer';

export class CreateRoomAssignmentDto {
  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  roomId: number;

  @ApiProperty({ example: 3 })
  @Type(() => Number)
  @IsNumber()
  waiterId: number;
}
