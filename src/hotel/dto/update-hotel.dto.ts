import { ApiExtraModels, ApiProperty, PartialType } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsEnum, IsOptional } from 'class-validator';
import { Statuses } from 'src/common/enums/status.enum';
import { CreateHotelDto } from './create-hotel.dto';

@ApiExtraModels(CreateHotelDto)
export class UpdateHotelDto extends CreateHotelDto {
  @ApiProperty({ example: 'ACTIVE', enum: Statuses, required: false })
  @Expose()
  @IsOptional()
  @IsEnum(Statuses)
  status?: Statuses;
}
