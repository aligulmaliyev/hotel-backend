import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@hotel.com', description: 'Email' })
  @IsString()
  email: string;

  @ApiProperty({ example: '12345678', description: 'İstifadəçi şifrəsi' })
  @IsString()
  password: string;
}
