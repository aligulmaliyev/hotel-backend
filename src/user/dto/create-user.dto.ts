import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { Statuses } from 'src/common/enums/status.enum';
import { UserRole } from 'src/common/enums/user-role.enum';

export class CreateUserDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  username: string;

  @ApiProperty({ example: 'admin@hotel.com' })
  @IsString()
  email: string;

  @ApiProperty({ example: '12345', required: true })
  @IsOptional()
  @IsString()
  password?: string;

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
    description: 'User roles',
    isArray: true,
    enum: UserRole,
    example: [UserRole.ADMIN],
  })
  @IsOptional()
  @IsEnum(UserRole, { each: true })
  roles: UserRole[];

  @ApiProperty({ example: 1 })
  @IsNumber()
  hotelId: number;
}
