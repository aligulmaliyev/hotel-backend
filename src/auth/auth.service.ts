import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { mapToUserResponse } from 'src/common/utils/map-to-user-response';
import { UserRole } from 'src/common/enums/user-role.enum';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async login(
    { email, password }: LoginDto,
  ): Promise<LoginResponseDto> {
    const user = await this.userService.getUserByEmail(email);
    try {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new BadRequestException('Password incorrect');
      }
    } catch (error) {
      throw new BadRequestException();
    }
    const payload = {
      username: user.username,
      email: user.email,
      sub: user.id,
      roles: user.roles,
      userType: 'user',
      hotelId: user.hotelId,
    };
    const selectedUser = mapToUserResponse(user);
    return {
      user: selectedUser,
      access_token: this.jwtService.sign(payload),
    };
  }
}
