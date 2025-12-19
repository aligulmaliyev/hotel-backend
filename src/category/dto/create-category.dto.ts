import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsEnum, IsIn, IsNumber, IsOptional, IsString } from 'class-validator';
import { Statuses } from 'src/common/enums/status.enum';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Dishes' })
  @Expose()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Dishes', required: false })
  @Expose()
  @IsString()
  description?: string;

  @ApiProperty({
    enum: Statuses,
    default: Statuses.ACTIVE,
    required: false,
  })
  @Expose()
  @IsOptional()
  @IsEnum(Statuses)
  status?: Statuses;
}
