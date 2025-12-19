import {
  IsString,
  IsNumber,
  IsOptional,
  IsIn,
  IsArray,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRoomDto {
  @ApiProperty({ example: 101 })
  @IsNumber()
  number: number;

  @ApiProperty({ example: 'Standard' })
  @IsString()
  type: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  floor: number;

  @ApiProperty({
    example: 'available',
    enum: ['available', 'occupied', 'cleaning', 'maintenance', 'reserved'],
  })
  @IsIn(['available', 'occupied', 'cleaning', 'maintenance', 'reserved'])
  availability:
    | 'available'
    | 'occupied'
    | 'cleaning'
    | 'maintenance'
    | 'reserved';

  @ApiProperty({ example: 150 })
  @IsNumber()
  price: number;

  @ApiProperty({ example: 2 })
  @IsNumber()
  @Min(1)
  maxGuests: number;

  @ApiProperty({ example: 25 })
  @IsNumber()
  @Min(1)
  size: number;

  @ApiProperty({
    example: 'Rahat və geniş otaq',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: ['wifi', 'tv'],
    type: [String],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  amenities?: string[];
}
