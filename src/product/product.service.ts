import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './entities/product.entity';
import { HotelService } from 'src/hotel/hotel.service';
import { ProductResponseDto } from './dto/product-response.dto';
import { plainToInstance } from 'class-transformer';
import { CategoryService } from 'src/category/category.service';
import { ProductListItemDto } from './dto/product-list-item.dto';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { UpdateProductDto } from './dto/update-product.dto';
import { CloudinaryService } from 'src/common/services/cloudinary.service';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    private hotelService: HotelService,
    private categoryService: CategoryService,
    private cloudinaryService: CloudinaryService,
  ) {}

  async createProduct(
    productDto: CreateProductDto,
    file: Express.Multer.File,
    currentUser: ICurrentUser,
  ): Promise<ProductListItemDto> {
    const hotel = await this.hotelService.getHotelById(currentUser.hotelId);
    const category = await this.categoryService.getCategoryById(
      Number(productDto.categoryId),
      currentUser.hotelId,
    );
    console.log(productDto);

    const parsedAddons =
      typeof productDto.addons === 'string'
        ? JSON.parse(productDto.addons)
        : productDto.addons;

    const parsedSizes =
      typeof productDto.sizes === 'string'
        ? JSON.parse(productDto.sizes)
        : productDto.sizes;

    const parsedIngredients =
      typeof productDto.ingredients === 'string'
        ? JSON.parse(productDto.ingredients)
        : productDto.ingredients;

    const booleanFields = [
      'isSpicy',
      'isVegetarian',
      'isVegan',
      'isGlutenFree',
      'isChefRecommendation',
      'isNewItem',
      'isPopular',
    ];

    for (const field of booleanFields) {
      productDto[field] = productDto[field] === 'true';
    }

    const numericFields = [
      'price',
      'stock',
      'weight',
      'calories',
      'categoryId',
    ];
    for (const field of numericFields) {
      if (typeof productDto[field] === 'string') {
        productDto[field] = Number(productDto[field]);
      }
    }
    let uploadResult = {} as UploadApiResponse;
    if (file) uploadResult = await this.cloudinaryService.uploadImage(file);

    const product = this.productRepository.create({
      ...productDto,
      hotel,
      category,
      addons: parsedAddons,
      sizes: parsedSizes,
      ingredients: parsedIngredients,
      imageUrl: uploadResult.secure_url,
      imagePublicId: uploadResult.public_id,
    });

    const newProduct = await this.productRepository.save(product);

    return plainToInstance(
      ProductListItemDto,
      { ...newProduct, categoryName: newProduct.category?.name },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async getAllProducts(hotelId: number): Promise<ProductListItemDto[]> {
    await this.hotelService.getHotelById(hotelId);
    const products = await this.productRepository.find({
      where: { hotelId },
      relations: ['category', 'addons', 'sizes'],
      order: {
        category: { name: 'ASC' },
        name: 'ASC', 
      },
    });

    return products.map((product) =>
      plainToInstance(
        ProductListItemDto,
        {
          ...product,
          categoryName: product.category?.name || 'Uncategorized',
        },
        { excludeExtraneousValues: true },
      ),
    );
  }

  async getProductById(
    id: number,
    hotelId: number,
  ): Promise<ProductResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const product = await this.productRepository.findOne({
      where: { id, hotelId },
      relations: ['category', 'addons', 'sizes'],
    });

    if (!product) throw new NotFoundException('Product not found');

    return plainToInstance(
      ProductResponseDto,
      { ...product, categoryName: product.category.name },
      {
        excludeExtraneousValues: true,
      },
    );
  }
  async updateProduct(
    id: number,
    productDto: UpdateProductDto,
    file: Express.Multer.File,
    { hotelId }: ICurrentUser,
  ): Promise<ProductResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const existingProduct = await this.productRepository.findOne({
      where: { id, hotelId },
    });
    if (!existingProduct) throw new NotFoundException('Product not found');

    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(file);
      productDto.imageUrl = uploadResult.secure_url;
      productDto.imagePublicId = uploadResult.public_id;

      await this.cloudinaryService.deleteImage(existingProduct.imagePublicId);
    }

    const updatedProduct = Object.assign(existingProduct, productDto);

    const savedProduct = await this.productRepository.save(updatedProduct);
    return plainToInstance(ProductResponseDto, savedProduct, {
      excludeExtraneousValues: true,
    });
  }

  async deleteProduct(id: number, { hotelId }: ICurrentUser): Promise<void> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const result = await this.productRepository.delete({ id, hotelId });
    if (result.affected === 0) {
      throw new NotFoundException('Product not found');
    }
    return result.raw;
  }
}
