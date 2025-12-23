import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Statuses } from 'src/common/enums/status.enum';
import { UserRole } from 'src/common/enums/user-role.enum';

export class EmployeeResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  username: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty({ enum: Statuses })
  @Expose()
  accountStatus: Statuses;

  @ApiProperty({ isArray: true, enum: UserRole })
  @Expose()
  roles: UserRole[];

  @ApiProperty()
  @Expose()
  hotelId: number;

  @ApiProperty()
  @Expose()
  hotelName: string;
}
