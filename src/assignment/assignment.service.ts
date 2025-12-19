import { AssignmentResponseDto } from './dto/assignment-response.dto';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ArrayContains, IsNull, Repository } from 'typeorm';
import { Assignment } from './entities/assignment.entity';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { HotelService } from 'src/hotel/hotel.service';
import { RoomService } from 'src/room/room.service';
import { OrderService } from 'src/order/order.service';
import { UserService } from 'src/user/user.service';
import { plainToInstance } from 'class-transformer';
import { CreateRoomAssignmentDto } from './dto/create-room-assignment.dto';
import { CreateOrderAssignmentDto } from './dto/create-order-assignment.dto';
import { UserRole } from 'src/common/enums/user-role.enum';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';
import { CreateRoomUsageAssignmentDto } from 'src/room-usage/dto/create-room-usage-assignment.dto';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class AssignmentService {
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @InjectRepository(RoomUsage)
    private readonly roomUsageRepository: Repository<RoomUsage>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly hotelService: HotelService,
    private readonly roomService: RoomService,
    private readonly orderService: OrderService,
    private readonly userService: UserService,
  ) {}

  /* ===================== ROOM ASSIGNMENT ===================== */
  async createAssignmentForRoom(
    dto: CreateRoomAssignmentDto,
    currentUser: ICurrentUser,
  ): Promise<AssignmentResponseDto> {
    const { roomId, waiterId } = dto;

    // Hotel check
    await this.hotelService.getHotelById(currentUser.hotelId);

    // User check
    const waiter = await this.userService.getUserById(waiterId);
    if (!waiter.roles.includes(UserRole.WAITER)) {
      throw new BadRequestException('User is not a waiter');
    }

    // Room check
    await this.roomService.getRoomById(roomId, currentUser);

    // Close existing active assignment for this room
    const existing = await this.assignmentRepository.findOne({
      where: {
        room: { id: roomId },
        hotel: { id: currentUser.hotelId },
        endDate: IsNull(),
      },
      relations: ['waiter'],
    });

    if (existing) {
      existing.endDate = new Date();
      await this.assignmentRepository.save(existing);
    }

    // Create new assignment
    const assignment = this.assignmentRepository.create({
      room: { id: roomId },
      waiter: { id: waiterId },
      hotel: { id: currentUser.hotelId },
      startDate: new Date(),
    });

    const saved = await this.assignmentRepository.save(assignment);

    return plainToInstance(AssignmentResponseDto, saved, {
      excludeExtraneousValues: true,
    });
  }

  /* ===================== ORDER ASSIGNMENT ===================== */
  async createAssignmentForOrder(
    dto: CreateOrderAssignmentDto,
    currentUser: ICurrentUser,
  ): Promise<AssignmentResponseDto> {
    const { orderId, waiterId } = dto;

    // Hotel check
    await this.hotelService.getHotelById(currentUser.hotelId);

    // User check
    const waiter = await this.userService.getUserById(waiterId);
    if (!waiter.roles.includes(UserRole.WAITER)) {
      throw new BadRequestException('User is not a waiter');
    }

    // Order check
    await this.orderService.getOrderById(orderId, currentUser.hotelId);

    // Close existing active assignment for this order
    const existing = await this.assignmentRepository.findOne({
      where: {
        order: { id: orderId },
        hotel: { id: currentUser.hotelId },
        endDate: IsNull(),
      },
      relations: ['waiter'],
    });

    if (existing) {
      existing.endDate = new Date();
      await this.assignmentRepository.save(existing);
    }

    // Create new assignment
    const assignment = this.assignmentRepository.create({
      order: { id: orderId },
      waiter: { id: waiterId },
      hotel: { id: currentUser.hotelId },
      startDate: new Date(),
    });

    const saved = await this.assignmentRepository.save(assignment);

    return plainToInstance(AssignmentResponseDto, saved, {
      excludeExtraneousValues: true,
    });
  }
  async assignWaiterToRoomUsage(
    dto: CreateRoomUsageAssignmentDto,
    currentUser: ICurrentUser,
  ) {
    const { roomUsageId, waiterId } = dto;

    // hotel check
    await this.hotelService.getHotelById(currentUser.hotelId);

    // waiter check
    const waiter = await this.userRepository.findOne({
      where: {
        id: waiterId,
        hotelId: currentUser.hotelId,
      },
    });

    if (!waiter || !waiter.roles.includes(UserRole.WAITER)) {
      throw new BadRequestException('User is not a waiter');
    }

    // roomUsage check
    const usage = await this.roomUsageRepository.findOne({
      where: {
        id: roomUsageId,
        isClosed: false,
        room: { hotelId: currentUser.hotelId },
      },
    });

    if (!usage) {
      throw new NotFoundException('Active room usage not found');
    }

    // əvvəlki aktiv assignment varsa bağla
    const active = await this.assignmentRepository.findOne({
      where: {
        roomUsage: { id: roomUsageId },
        endDate: IsNull(),
      },
    });

    if (active) {
      active.endDate = new Date();
      await this.assignmentRepository.save(active);
    }

    // yeni assignment
    const assignment = this.assignmentRepository.create({
      waiter,
      roomUsage: usage,
      hotel: { id: currentUser.hotelId },
      startDate: new Date(),
    });

    return this.assignmentRepository.save(assignment);
  }

  async getWaitersWithAvailability(hotelId: number) {
    const waiters = await this.userRepository.find({
      where: {
        hotelId,
        roles: ArrayContains([UserRole.WAITER]),
      },
      relations: ['assignments'],
    });

    return waiters.map((waiter) => ({
      id: waiter.id,
      name: waiter.name,
      available: !waiter.assignments?.some((a) => a.endDate === null),
    }));
  }
}
