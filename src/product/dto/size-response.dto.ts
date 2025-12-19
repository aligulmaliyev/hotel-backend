import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';
import { Expose } from 'class-transformer';
import { CreateSizeDto } from './create-size.dto';

export class SizeResponseDto extends CreateSizeDto {
  @ApiProperty()
  @IsNumber()
  @Expose()
  id: number;
}
