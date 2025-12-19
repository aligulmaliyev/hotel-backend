import { ApiProperty } from '@nestjs/swagger';
import { CreateAddonDto } from './create-addon.dto';
import { IsNumber } from 'class-validator';
import { Expose } from 'class-transformer';

export class AddonResponseDto extends CreateAddonDto {
  @ApiProperty()
  @IsNumber()
  @Expose()
  id: number;
}
