import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { HotelModule } from 'src/hotel/hotel.module';
import { Category } from 'src/category/entities/category.entity';
import { CategoryModule } from 'src/category/category.module';
import { CloudinaryService } from 'src/common/services/cloudinary.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product, Category, Hotel]),
    CategoryModule,
    HotelModule,
  ],
  controllers: [ProductController],
  providers: [ProductService,CloudinaryService],
  exports: [ProductService],
})
export class ProductModule {}
