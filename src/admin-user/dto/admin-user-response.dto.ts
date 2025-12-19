import { ApiProperty } from '@nestjs/swagger';
import { AdminUserDto } from './admin-user.dto';

export class AdminUserResponseDto {
  @ApiProperty()
  user: AdminUserDto;
  
  @ApiProperty()
  access_token: string;
}
