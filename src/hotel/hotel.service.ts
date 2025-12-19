import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHotelDto } from './dto/create-hotel.dto';
import { HotelResponseDto } from './dto/hotel-response.dto';
import { Hotel } from './entities/hotel.entity';
import { plainToInstance } from 'class-transformer';
import { Statuses } from 'src/common/enums/status.enum';
import { UpdateHotelDto } from './dto/update-hotel.dto';

@Injectable()
export class HotelService {
  constructor(
    @InjectRepository(Hotel)
    private hotelRepository: Repository<Hotel>,
  ) {}

  async createHotel(hotelDto: CreateHotelDto): Promise<HotelResponseDto> {
    const newHotelModel = { ...hotelDto, status: Statuses.ACTIVE };
    const newHotel = this.hotelRepository.create(newHotelModel);

    const hotel = await this.hotelRepository.save(newHotel);
    return plainToInstance(HotelResponseDto, hotel, {
      excludeExtraneousValues: true,
    });
  }

  async getAllHotels(): Promise<HotelResponseDto[]> {
    const hotels = await this.hotelRepository.find();
    return hotels.map((hotel) =>
      plainToInstance(HotelResponseDto, hotel, {
        excludeExtraneousValues: true,
      }),
    );
  }

  async getHotelById(id: number): Promise<HotelResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const hotel = await this.hotelRepository.findOne({ where: { id } });

    if (!hotel) throw new NotFoundException('Hotel not found');

    return plainToInstance(HotelResponseDto, hotel, {
      excludeExtraneousValues: true,
    });
  }
  async updateHotel(
    id: number,
    hotelDto: UpdateHotelDto,
  ): Promise<HotelResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const existingHotel = await this.hotelRepository.findOne({ where: { id } });
    if (!existingHotel) throw new NotFoundException('Hotel not found');

    const updatedHotel = Object.assign(existingHotel, hotelDto);
    const savedHotel = await this.hotelRepository.save(updatedHotel);
    return plainToInstance(HotelResponseDto, savedHotel, {
      excludeExtraneousValues: true,
    });
  }
  async deleteHotel(id: number): Promise<void> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const result = await this.hotelRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Hotel not found');
    }
    return result.raw
  }
}
