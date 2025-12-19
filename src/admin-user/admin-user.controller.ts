import { Body, Controller, Post } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';
import { ApiBody, ApiCreatedResponse } from '@nestjs/swagger';
import { AdminUserService } from './admin-user.service';
import { AdminUserResponseDto } from './dto/admin-user-response.dto';
import { LoginAdminUserDto } from './dto/login-admin-user.dto';

@Controller('admin-user')
export class AdminUserController {
  constructor(private adminUserService: AdminUserService) {}

  @ApiCreatedResponse({ type: AdminUserResponseDto })
  @ApiBody({ type: LoginAdminUserDto })
  @Public()
  @Post()
  async login(@Body() body: LoginAdminUserDto) {
    return this.adminUserService.login(body);
  }
}
