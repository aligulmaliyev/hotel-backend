import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Statuses } from 'src/common/enums/status.enum';
import { AddonResponseDto } from './addon-response.dto';
import { SizeResponseDto } from './size-response.dto';

export class ProductListItemDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Plov' })
  @IsString()
  @Expose()
  name: string;

  @ApiProperty({ example: 'Ənənəvi Azərbaycan plovu' })
  @IsString()
  @Expose()
  description: string;

  @ApiProperty({ example: 15 })
  @IsNumber()
  @Expose()
  price: number;

  @ApiProperty({ example: Statuses.ACTIVE })
  @IsString()
  @Expose()
  status: Statuses;

  @ApiProperty({ example: 'all-day' })
  @IsOptional()
  @IsString()
  @Expose()
  availability?: string;

  @ApiProperty({ example: 10 })
  @IsOptional()
  @IsNumber()
  @Expose()
  stock?: string;

  @ApiProperty({ example: 'Əsas yeməklər' })
  @Expose()
  categoryName: string;

  @ApiProperty({ type: [AddonResponseDto] })
  @Type(() => AddonResponseDto)
  @Expose()
  addons: AddonResponseDto[];

  @ApiProperty({ example: true })
  @Expose()
  isSpicy: boolean;

  @ApiProperty({ type: [SizeResponseDto] })
  @Type(() => SizeResponseDto)
  @Expose()
  sizes: SizeResponseDto[];

  @ApiProperty({
    example:
      'https://res.cloudinary.com/demo/image/upload/v1234567890/sample.jpg',
    required: false,
  })
  @Expose()
  imageUrl?: string;
}
