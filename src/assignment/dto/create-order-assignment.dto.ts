import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderAssignmentDto {
  @ApiProperty({ example: 3 })
  @Type(() => Number)
  @IsNumber()
  waiterId: number;

  @ApiProperty({ example: 3 })
  @Type(() => Number)
  @IsNumber()
  orderId: number;
}
