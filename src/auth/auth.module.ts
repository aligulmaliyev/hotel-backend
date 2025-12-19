import { Module } from '@nestjs/common';
import { UserModule } from '../user/user.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { JwtCoreModule } from 'src/common/modules/jwt-core.module';
import { AuthCoreModule } from 'src/common/modules/auth-core.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtCoreModule,
    AuthCoreModule,
    UserModule,
  ],
})
export class AuthModule {}
