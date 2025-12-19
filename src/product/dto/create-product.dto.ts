import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Expose, Type } from 'class-transformer';
import { Statuses } from 'src/common/enums/status.enum';
import { CreateAddonDto } from './create-addon.dto';
import { CreateSizeDto } from './create-size.dto';

export class CreateProductDto {
  @ApiProperty({ example: 'Plov' })
  @IsString()
  @Expose()
  name: string;

  @ApiProperty({ example: 'Ənənəvi Azərbaycan plovu' })
  @IsString()
  @Expose()
  description: string;

  @ApiProperty({
    example:
      'Ənənəvi Azərbaycan plovu - düyü, qoyun əti, kök, soğan və zəfəran ilə hazırlanır. Plov xüsusi ədviyyatlar və zəfəran ilə zənginləşdirilərək, ənənəvi üsulla bişirilir və ailə toplaşmalarının vazkeçilməz yeməyidir.',
  })
  @IsString()
  @Expose()
  detailedDescription: string;

  @ApiProperty({ example: 15.5 })
  @Type(() => Number)
  @IsNumber()
  @Expose()
  price: number;

  @ApiProperty({ example: Statuses.ACTIVE })
  @IsString()
  @Expose()
  status: Statuses;

  @ApiProperty({ example: 500, required: false })
  @IsOptional()
  @IsNumber()
  @Expose()
  weight?: number;

  @ApiProperty({ example: '25-30 dəq', required: false })
  @IsOptional()
  @IsString()
  @Expose()
  preparationTime?: string;

  @ApiProperty({ example: 450, required: false })
  @IsOptional()
  @IsNumber()
  @Expose()
  calories?: number;

  @ApiProperty({ example: 'hot', required: false })
  @IsOptional()
  @IsString()
  @Expose()
  temperature?: string;

  @ApiProperty({ example: 'all-day', required: false })
  @IsOptional()
  @IsString()
  @Expose()
  availability?: string;

  @ApiProperty({ example: 10, required: false })
  @IsOptional()
  @IsNumber()
  @Expose()
  stock?: number;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isSpicy?: boolean;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isVegetarian?: boolean;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isVegan?: boolean;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isGlutenFree?: boolean;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isChefRecommendation?: boolean;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isNewItem?: boolean;

  @ApiProperty({ default: false })
  @IsOptional()
  @IsBoolean()
  @Expose()
  isPopular?: boolean;

  @ApiProperty({ example: ['Düyü', 'Ət'], required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Expose()
  ingredients?: string[];

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Expose()
  categoryId: number;

  @ApiProperty({ type: [CreateAddonDto], required: false })
  @ValidateNested({ each: true })
  @Type(() => CreateAddonDto)
  @Expose()
  addons?: CreateAddonDto[];

  @ApiProperty({ type: [CreateSizeDto], required: false })
  @ValidateNested({ each: true })
  @Type(() => CreateSizeDto)
  @Expose()
  sizes?: CreateSizeDto[];
}
