import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, IsBoolean } from 'class-validator';

export class CreateRoomUsageExtraDto {
  @ApiProperty({
    example: 'Televizor zədələnib',
    description: 'Əlavə xidmət və ya zədə başlığı',
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    example: 'Ekran sınıb',
    description: 'Əlavə açıqlama',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 200,
    description: 'Qiymət (AZN)',
  })
  @IsNumber()
  price: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Zədə olub-olmaması',
  })
  @IsOptional()
  @IsBoolean()
  isDamage?: boolean;
}
