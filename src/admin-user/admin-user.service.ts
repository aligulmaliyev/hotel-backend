import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminUser } from './entities/admin-user.entity';

import { AdminUserResponseDto } from './dto/admin-user-response.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { plainToInstance } from 'class-transformer';
import { LoginAdminUserDto } from './dto/login-admin-user.dto';

@Injectable()
export class AdminUserService {
  constructor(
    @InjectRepository(AdminUser)
    private adminUserRepository: Repository<AdminUser>,
    private jwtService: JwtService,
  ) {}

  async login({
    email,
    password,
  }: LoginAdminUserDto): Promise<AdminUserResponseDto> {
    const user = await this.adminUserRepository.findOne({
      where: { email },
    });
    if (!user) throw new BadRequestException('Username invalid');
    try {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new BadRequestException('Password incorrect');
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
    const payload = {
      username: user.username,
      email: user.email,
      sub: user.id,
      roles: user.roles,
      userType: 'admin',
    };
    const selectedUser = plainToInstance(AdminUser, user, {
      excludePrefixes: ['password'],
    });
    return {
      user: selectedUser,
      access_token: this.jwtService.sign(payload),
    };
  }
  async getUserByEmail(email: string): Promise<AdminUser> {
    if (!email) {
      throw new BadRequestException('Username not be empty');
    }

    const user = await this.adminUserRepository.findOne({
      where: { email },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
