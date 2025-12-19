import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { CategoryResponseDto } from './dto/category-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('categories')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @ApiOkResponse({ type: [CategoryResponseDto] })
  @Public()
  @Get(':hotelId')
  getAllProductCategories(@Param('hotelId', ParseIntPipe) hotelId: number) {
    return this.categoryService.getAllProductCategories(hotelId);
  }

  @ApiOkResponse({ type: CategoryResponseDto })
  @Public()
  @Get(':id/hotel/:hotelId')
  getCategoryById(
    @Param('id', ParseIntPipe) id: number,
    @Param('hotelId', ParseIntPipe) hotelId: number,
  ) {
    return this.categoryService.getCategoryById(id, hotelId);
  }

  @ApiCreatedResponse({ type: CategoryResponseDto })
  @ApiBody({ type: CreateCategoryDto })
  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Post()
  async createCategory(
    @Body() body: CreateCategoryDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.categoryService.createCategory(body, user);
  }

  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Put(':id')
  async updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCategoryDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.categoryService.updateCategory(id, body, user);
  }

  @ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  async deleteCategory(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.categoryService.deleteCategory(id, user);
  }
}
