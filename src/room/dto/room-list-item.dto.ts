import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { AssignmentResponseDto } from 'src/assignment/dto/assignment-response.dto';

export class RoomListResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  number: number;

  @ApiProperty()
  @Expose()
  type: string;

  @ApiProperty()
  @Expose()
  floor: number;

  @ApiProperty()
  @Expose()
  availability: string;

  @ApiProperty()
  @Expose()
  price: number;

  @ApiProperty()
  @Expose()
  maxGuests: number;

  @ApiProperty({ example: 'Ali Aliyev' })
  @Expose()
  waiterName: string;
}
