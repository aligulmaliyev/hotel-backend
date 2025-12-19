import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { HotelModule } from './hotel/hotel.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { AdminUserModule } from './admin-user/admin-user.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { RoomModule } from './room/room.module';
import { AssignmentModule } from './assignment/assignment.module';
import { OrderModule } from './order/order.module';
import * as multer from 'multer';
import { MulterModule } from '@nestjs/platform-express';
import { QRCodeModule } from './qr-code/qr-code.module';
import { BookingIntegrationModule } from './integrations/booking/booking.module';
import { ReportsModule } from './reports/reports.module';
import { RoomUsageModule } from './room-usage/room-usage.module';
import { CustomerModule } from './customers/customer.module';
import { EmployeeModule } from './employee/employee.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const sslEnv = String(config.get('DB_SSL') ?? '').toLowerCase();
        const sslEnabled = sslEnv === 'true' || sslEnv === '1';
        const sslOption = sslEnabled ? { rejectUnauthorized: false } : false;

        return {
          type: 'postgres',
          host: config.get('POSTGRES_HOST'),
          port: config.get('POSTGRES_PORT'),
          username: config.get('POSTGRES_USER'),
          password: config.get('POSTGRES_PASSWORD'),
          database: config.get('POSTGRES_DATABASE'),
          autoLoadEntities: true,

          synchronize: false,
          ssl: sslOption,
        } as const;
      },
    }),
    MulterModule.register({
      storage: multer.memoryStorage(),
    }),
    AdminUserModule,
    AuthModule,
    UserModule,
    HotelModule,
    CategoryModule,
    ProductModule,
    RoomModule,
    AssignmentModule,
    OrderModule,
    QRCodeModule,
    BookingIntegrationModule,
    ReportsModule,
    RoomUsageModule,
    CustomerModule,
    EmployeeModule
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}
