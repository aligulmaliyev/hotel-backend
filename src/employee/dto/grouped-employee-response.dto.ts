import { ApiProperty } from '@nestjs/swagger';
import { EmployeeResponseDto } from './employee-response.dto';

export class GroupedEmployeeResponseDto {
  @ApiProperty({ type: [EmployeeResponseDto] })
  receptionists: EmployeeResponseDto[];

  @ApiProperty({ type: [EmployeeResponseDto] })
  waiters: EmployeeResponseDto[];
}
