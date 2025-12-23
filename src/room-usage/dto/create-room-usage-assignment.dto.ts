// dto/create-room-usage-assignment.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class CreateRoomUsageAssignmentDto {
  @ApiProperty()
  @IsInt()
  roomUsageId: number;

  @ApiProperty()
  @IsInt()
  waiterId: number;
}
