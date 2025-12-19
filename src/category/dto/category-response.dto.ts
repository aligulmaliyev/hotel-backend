import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Statuses } from 'src/common/enums/status.enum';

export class CategoryResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty({ required: false })
  @Expose()
  description?: string;

  @ApiProperty()
  @Expose()
  status: Statuses;
}
