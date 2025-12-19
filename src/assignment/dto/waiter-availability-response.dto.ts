// src/user/dto/waiter-availability-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class WaiterAvailabilityResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  available: boolean;
}
