import { forwardRef, Module } from '@nestjs/common';
import { AdminUserService } from './admin-user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminUser } from './entities/admin-user.entity';
import { AdminUserController } from './admin-user.controller';
import { JwtCoreModule } from 'src/common/modules/jwt-core.module';
import { AuthCoreModule } from 'src/common/modules/auth-core.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AdminUser]),
    JwtCoreModule,
    forwardRef(() => AuthCoreModule),
  ],
  controllers: [AdminUserController],
  providers: [AdminUserService],
  exports: [AdminUserService],
})
export class AdminUserModule {}
