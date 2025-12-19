import { Module } from '@nestjs/common';
import { JwtStrategy } from 'src/common/strategies/jwt.strategy';
import { JwtCoreModule } from './jwt-core.module';
import { UserModule } from 'src/user/user.module';
import { AdminUserModule } from 'src/admin-user/admin-user.module';

@Module({
  imports: [
    JwtCoreModule,
    UserModule,       
    AdminUserModule, 
  ],
  providers: [JwtStrategy],
  exports: [JwtStrategy],
})
export class AuthCoreModule {}
