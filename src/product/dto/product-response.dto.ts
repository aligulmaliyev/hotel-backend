import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { AddonResponseDto } from './addon-response.dto';
import { Statuses } from 'src/common/enums/status.enum';
import { SizeResponseDto } from './size-response.dto';

export class ProductResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Plov' })
  @Expose()
  name: string;

  @ApiProperty({ example: 'Ənənəvi Azərbaycan plovu' })
  @Expose()
  description: string;

  @ApiProperty({
    example:
      'Ənənəvi Azərbaycan plovu - düyü, qoyun əti, kök, soğan və zəfəran ilə hazırlanır. Plov xüsusi ədviyyatlar və zəfəran ilə zənginləşdirilərək, ənənəvi üsulla bişirilir və ailə toplaşmalarının vazkeçilməz yeməyidir.',
  })
  @Expose()
  detailedDescription;
  
  @ApiProperty({ example: 15 })
  @Expose()
  price: number;

  @ApiProperty({ example: Statuses.ACTIVE })
  @Expose()
  status: Statuses;

  @ApiProperty({ example: 500 })
  @Expose()
  weight?: number;

  @ApiProperty({ example: '25-30 dəq' })
  @Expose()
  preparationTime?: string;

  @ApiProperty({ example: 450 })
  @Expose()
  calories?: number;

  @ApiProperty({ example: 'hot' })
  @Expose()
  temperature?: string;

  @ApiProperty({ example: 'all-day' })
  @Expose()
  availability?: string;

  @ApiProperty({ example: 10 })
  @Expose()
  stock?: number;

  @ApiProperty({ default: false })
  @Expose()
  isSpicy?: boolean;

  @ApiProperty({ default: false })
  @Expose()
  isVegetarian?: boolean;

  @ApiProperty({ default: false })
  @Expose()
  isVegan?: boolean;

  @ApiProperty({ default: false })
  @Expose()
  isGlutenFree?: boolean;

  @ApiProperty({ default: false })
  @Expose()
  isChefRecommendation?: boolean;

  @ApiProperty({ default: false })
  @Expose()
  isNewItem?: boolean;

  @ApiProperty({ default: false })
  @Expose()
  isPopular?: boolean;

  @ApiProperty({ example: ['Düyü', 'Ət'], required: false, type: [String] })
  @Expose()
  ingredients?: string[];

  @ApiProperty({ example: 1 })
  @Expose()
  categoryId: number;

  @ApiProperty({ type: [AddonResponseDto] })
  @Type(() => AddonResponseDto)
  @Expose()
  addons: AddonResponseDto[];

  @ApiProperty({ type: [SizeResponseDto] })
  @Type(() => SizeResponseDto)
  @Expose()
  sizes: SizeResponseDto[];

  @ApiProperty({ example: 'Əsas yeməklər' })
  @Expose()
  categoryName: string;

  @ApiProperty({
    example:
      'https://res.cloudinary.com/demo/image/upload/v1234567890/sample.jpg',
    required: false,
  })
  @Expose()
  imageUrl?: string;
}
