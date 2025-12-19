import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LoginAdminUserDto {
  @ApiProperty({ example: 'admin@example.com', description: 'Email' })
  @IsString()
  email: string;

  @ApiProperty({ example: '12345678', description: 'İstifadəçi şifrəsi' })
  @IsString()
  password: string;
}
