import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CreateAddonDto {
  @ApiProperty()
  @IsString()
  @Expose()
  name: string;

  @ApiProperty({ example: 15.5 })
  @Type(() => Number)
  @IsNumber()
  @Expose()
  price: number;
}
