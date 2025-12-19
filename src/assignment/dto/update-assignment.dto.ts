import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateOrderAssignmentDto } from './create-order-assignment.dto';
import { IsDate, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateAssignmentDto extends PartialType(CreateOrderAssignmentDto) {
  @ApiProperty({ example: '2025-07-23T18:00:00Z' })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  endDate?: Date;
}
