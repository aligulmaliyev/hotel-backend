import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AdminUserService } from 'src/admin-user/admin-user.service';
import { UserService } from 'src/user/user.service';
import { ICurrentUser } from '../types/CurrentUser';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private userService: UserService,
    private adminUserService: AdminUserService,
  ) {
    const jwtSecret = configService.get<string>('JWT_SECRET');
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: any) {
    const { email, userType } = payload;

    if (!userType) {
      throw new UnauthorizedException('User type is missing in token');
    }

    let user: any;

    if (userType === 'admin') {
      user = await this.adminUserService.getUserByEmail(email);
    } else if (userType === 'user') {
      user = await this.userService.getUserByEmail(email);
    }

    if (!user) {
      throw new UnauthorizedException();
    }

    return {
      userId: payload.sub,
      username: payload.username,
      email: payload.email,
      roles: payload.roles,
      userType,
      hotelId: payload.hotelId,
    } as ICurrentUser;
  }
}
