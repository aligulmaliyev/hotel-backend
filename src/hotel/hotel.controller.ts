import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { HotelService } from './hotel.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { HotelResponseDto } from './dto/hotel-response.dto';
import { CreateHotelDto } from './dto/create-hotel.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { UpdateHotelDto } from './dto/update-hotel.dto';

@ApiBearerAuth()
@Roles(UserRole.SUPER_ADMIN)
@Controller('hotels')
export class HotelController {
  constructor(private hotelService: HotelService) {}

  @ApiCreatedResponse({ type: HotelResponseDto })
  @ApiBody({ type: CreateHotelDto })
  @Post()
  async createHotel(@Body() body: CreateHotelDto) {
    return this.hotelService.createHotel(body);
  }

  @ApiOkResponse({ type: [HotelResponseDto] })
  @Get()
  getAllHotels() {
    return this.hotelService.getAllHotels();
  }

  @ApiOkResponse({ type: HotelResponseDto })
  @Get(':id')
  findHotelById(@Param('id') id: string) {
    return this.hotelService.getHotelById(+id);
  }

  @Put(':id')
  async updateHotel(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateHotelDto,
  ) {
    return this.hotelService.updateHotel(id, body);
  }
  
  @Delete(':id')
  async deleteHotel(@Param('id', ParseIntPipe) id: number) {
    return this.hotelService.deleteHotel(id);
  }
}
