import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { CreateRoomUsageExtraDto } from './create-room-usage-extra.dto';

export class CreateRoomUsageExtrasDto {
  @ApiProperty({
    type: [CreateRoomUsageExtraDto],
    description: 'Əlavə xidmətlər və zədələrin siyahısı',
    example: [
      {
        title: 'Mini bar istifadəsi',
        description: '2 içki',
        price: 15,
        isDamage: false,
      },
      {
        title: 'Stul qırılıb',
        price: 50,
        isDamage: true,
      },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateRoomUsageExtraDto)
  extras: CreateRoomUsageExtraDto[];
}
