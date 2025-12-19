import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from 'src/user/dto/user-response.dto';

export class LoginResponseDto {
  @ApiProperty()
  user: UserResponseDto;
  
  @ApiProperty()
  access_token: string;
}
