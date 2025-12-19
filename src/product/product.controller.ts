import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Req,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ProductService } from './product.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ProductResponseDto } from './dto/product-response.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { ProductListItemDto } from './dto/product-list-item.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { UpdateProductDto } from './dto/update-product.dto';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { Public } from 'src/common/decorators/public.decorator';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(private productService: ProductService) {}

  @ApiOkResponse({ type: [ProductListItemDto] })
  @Public()
  @Get(':hotelId')
  getAllProducts(@Param('hotelId', ParseIntPipe) hotelId: number) {
    return this.productService.getAllProducts(hotelId);
  }

  @ApiOkResponse({ type: ProductResponseDto })
  @Public()
  @Get(':id/hotel/:hotelId')
  getProductById(
    @Param('id') id: string,
    @Param('hotelId', ParseIntPipe) hotelId: number,
  ) {
    return this.productService.getProductById(+id, hotelId);
  }

  @ApiCreatedResponse({ type: ProductListItemDto })
  @ApiBody({ type: CreateProductDto })
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Post()
  @UseInterceptors(FileInterceptor('image'))
  createProduct(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
    @CurrentUser() user,
  ) {
    const body = req.body as unknown as CreateProductDto;
    return this.productService.createProduct(body, file, user);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('image'))
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  async updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateProductDto,
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.productService.updateProduct(id, body, file, user);
  }

  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  async deleteProduct(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.productService.deleteProduct(id, user);
  }
}
