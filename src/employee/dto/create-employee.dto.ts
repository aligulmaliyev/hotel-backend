import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { Statuses } from 'src/common/enums/status.enum';
import { UserRole } from 'src/common/enums/user-role.enum';

export class CreateEmployeeDto {
  @ApiProperty({ example: 'waiter1' })
  @IsString()
  username: string;

  @ApiProperty({ example: 'waiter1@hotel.com' })
  @IsString()
  email: string;

  @ApiProperty({ example: '12345' })
  @IsString()
  password: string;

  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    enum: Statuses,
    default: Statuses.ACTIVE,
    required: false,
  })
  @IsOptional()
  @IsEnum(Statuses)
  accountStatus?: Statuses;

  @ApiProperty({
    description: 'Employee roles (ADMIN, RECEPTIONIST, WAITER)',
    isArray: true,
    enum: UserRole,
    example: [UserRole.WAITER],
  })
  @IsEnum(UserRole, { each: true })
  roles: UserRole[];

  @ApiProperty({ example: 1 })
  @IsNumber()
  hotelId: number;
}
