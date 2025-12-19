import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from './entities/category.entity';
import { HotelService } from 'src/hotel/hotel.service';
import { CategoryResponseDto } from './dto/category-response.dto';
import { plainToInstance } from 'class-transformer';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
    private hotelService: HotelService,
  ) {}

  async createCategory(
    categoryDto: CreateCategoryDto,
    { hotelId }: ICurrentUser,
  ): Promise<CategoryResponseDto> {
    const hotel = await this.hotelService.getHotelById(hotelId);

    const category = this.categoryRepository.create({
      ...categoryDto,
      hotel,
    });

    const newCategory = await this.categoryRepository.save(category);

    return plainToInstance(Category, newCategory, {
      excludePrefixes: ['hotel'],
    });
  }

  async getAllProductCategories(hotelId): Promise<CategoryResponseDto[]> {
    await this.hotelService.getHotelById(hotelId);
    const categories = await this.categoryRepository.findBy({
      hotelId,
    });

    return categories.map((category) =>
      plainToInstance(Category, category, {
        excludePrefixes: ['hotel'],
      }),
    );
  }

  async getCategoryById(
    id: number,
    hotelId: number,
  ): Promise<CategoryResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const category = await this.categoryRepository.findOne({
      where: { id, hotelId },
    });

    if (!category) throw new NotFoundException('Category not found');

    return plainToInstance(Category, category, {
      excludePrefixes: ['hotel'],
    });
  }

  async updateCategory(
    id: number,
    categoryDto: UpdateCategoryDto,
    { hotelId }: ICurrentUser,
  ): Promise<CategoryResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const existingCategory = await this.categoryRepository.findOne({
      where: { id, hotelId },
    });
    if (!existingCategory) throw new NotFoundException('Category not found');

    const updatedUser = Object.assign(existingCategory, categoryDto);

    const savedCategory = await this.categoryRepository.save(updatedUser);
    return plainToInstance(Category, savedCategory, {
      excludePrefixes: ['hotel'],
    });
  }

  async deleteCategory(id: number, { hotelId }: ICurrentUser): Promise<void> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const result = await this.categoryRepository.delete({ id, hotelId });
    if (result.affected === 0) {
      throw new NotFoundException('Category not found');
    }
    return result.raw;
  }
}
