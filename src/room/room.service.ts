import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HotelService } from 'src/hotel/hotel.service';
import { plainToInstance } from 'class-transformer';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { Room } from './entities/room.entity';
import { CreateRoomDto } from './dto/create-room.dto';
import { RoomListResponseDto } from './dto/room-list-item.dto';
import { RoomResponseDto } from './dto/room-response.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@Injectable()
export class RoomService {
  constructor(
    @InjectRepository(Room)
    private roomRepository: Repository<Room>,
    private hotelService: HotelService,
  ) {}

  async createRoom(
    roomDto: CreateRoomDto,
    currentUser: ICurrentUser,
  ): Promise<RoomListResponseDto> {
    const hotel = await this.hotelService.getHotelById(currentUser.hotelId);

    const existingRoom = await this.roomRepository.findOne({
      where: { number: roomDto.number, hotelId: currentUser.hotelId },
    });

    if (existingRoom)
      throw new BadRequestException('Room number already exists');

    const room = this.roomRepository.create({
      ...roomDto,
      hotel,
    });
    const newRoom = await this.roomRepository.save(room);

    return plainToInstance(RoomListResponseDto, newRoom, {
      excludeExtraneousValues: true,
    });
  }

  async getAllRooms({ hotelId }: ICurrentUser): Promise<RoomListResponseDto[]> {
    this.hotelService.getHotelById(hotelId);
    const rooms = await this.roomRepository.find({
      where: {
        hotelId,
      },
      relations: ['assignments', 'assignments.waiter'],
    });

    return rooms?.map((room) => {
      const activeAssignment = room.assignments?.find((a) => !a.endDate);
      const waiterName = activeAssignment?.waiter?.name || null;
      return plainToInstance(
        RoomListResponseDto,
        {
          ...room,
          waiterName,
        },
        {
          excludeExtraneousValues: true,
        },
      );
    });
  }

  async getRoomById(
    id: number,
    { hotelId }: ICurrentUser,
  ): Promise<RoomResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const room = await this.roomRepository.findOne({
      where: { id, hotelId },
      relations: ['assignments', 'assignments.waiter'],
    });
    if (!room) throw new NotFoundException('Room not found');

    const activeAssignment = room.assignments?.find((a) => !a.endDate);
    const waiterName = activeAssignment?.waiter?.name || null;

    return plainToInstance(
      RoomResponseDto,
      { ...room, waiterName },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async updateRoom(
    id: number,
    roomDto: UpdateRoomDto,
    { hotelId }: ICurrentUser,
  ): Promise<RoomResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');
    const existingRoom = await this.roomRepository.findOne({
      where: { id, hotelId },
    });
    if (!existingRoom) throw new NotFoundException('Room not found');

    const updatedRoom = Object.assign(existingRoom, roomDto);

    const savedRoom = await this.roomRepository.save(updatedRoom);
    return plainToInstance(RoomResponseDto, savedRoom, {
      excludeExtraneousValues: true,
    });
  }

  async deleteRoom(id: number, { hotelId }: ICurrentUser): Promise<void> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const result = await this.roomRepository.delete({ id, hotelId });
    if (result.affected === 0) {
      throw new NotFoundException('Room not found');
    }
    return result.raw;
  }

  async changeRoomAvailability(
    roomId: number,
    availability:
      | 'available'
      | 'occupied'
      | 'cleaning'
      | 'maintenance'
      | 'reserved',
    { hotelId }: ICurrentUser,
  ): Promise<RoomResponseDto> {
    const room = await this.roomRepository.findOne({
      where: { id: roomId, hotelId },
    });

    if (!room) throw new NotFoundException('Room not found');

    room.availability = availability;
    const savedRoom = await this.roomRepository.save(room);

    return plainToInstance(RoomResponseDto, savedRoom, {
      excludeExtraneousValues: true,
    });
  }
}
