import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { HotelModule } from 'src/hotel/hotel.module';

@Module({
  imports: [TypeOrmModule.forFeature([Category, Hotel]), HotelModule],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService],
})
export class CategoryModule {}
