import { ApiExtraModels, ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { CreateHotelDto } from './create-hotel.dto';
import { Statuses } from 'src/common/enums/status.enum';
import { IsEnum } from 'class-validator';

@ApiExtraModels(CreateHotelDto)
export class HotelResponseDto extends CreateHotelDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: '2025-07-10T13:00:00Z' })
  @Expose()
  createdAt: Date;

  @ApiProperty({
    enum: Statuses,
    default: Statuses.ACTIVE,
    required: false,
  })
  @Expose()
  @IsEnum(Statuses)
  status: Statuses;
}
