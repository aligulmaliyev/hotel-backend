import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoomUsage } from './entities/room-usage.entity';
import { Room } from 'src/room/entities/room.entity';
import { Customer } from 'src/customers/entities/customer.entity';
import { CreateRoomUsageDto } from './dto/create-room-usage.dto';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { Order } from 'src/order/entities/order.entity';
import { RoomUsageType } from 'src/common/enums/room-usage-type.enum';
import { RoomUsageResponseDto } from './dto/room-usage-response.dto';
import { CreateRoomUsageExtraDto } from './dto/create-room-usage-extra.dto';
import { RoomUsageExtra } from './entities/room-usage-extra.entity';
import { CreateRoomUsageExtrasDto } from './dto/create-room-usage-extras.dto';
import { CheckoutRoomDto } from './dto/checkout-room.dto';
import { OrderStatus } from 'src/common/enums/order-status';
import { UpdateRoomUsageDto } from './dto/update-room-usage.dto';

interface PriceCalculationInput {
  usageType: RoomUsageType;
  startTime: Date;
  endTime?: Date | null;
  roomPrice: number;
  discount?: number;
}

@Injectable()
export class RoomUsageService {
  constructor(
    @InjectRepository(RoomUsage)
    private readonly roomUsageRepository: Repository<RoomUsage>,

    @InjectRepository(RoomUsageExtra)
    private readonly roomUsageExtraRepository: Repository<RoomUsageExtra>,

    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,

    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,

    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  /* ===================== LISTS ===================== */
  async getCurrentGuests(user: ICurrentUser): Promise<RoomUsageResponseDto[]> {
    const usages = await this.roomUsageRepository.find({
      where: {
        isReservation: false,
        isClosed: false,
        room: { hotelId: user.hotelId },
      },
      relations: ['room', 'customer'],
      order: { createdAt: 'DESC' },
    });

    return usages.map((usage) => {
      const duration = this.calculateDuration(usage);
      const durationType =
        usage.usageType === RoomUsageType.HOURLY ? 'hour' : 'day';

      return {
        ...usage,
        duration,
        durationType,
        room: usage.room,
        customer: usage.customer,
      };
    }) as any;
  }

  async getClosedRoomUsages(user: ICurrentUser) {
    const usages = await this.roomUsageRepository.find({
      where: {
        isReservation: false,
        isClosed: true,
        room: { hotelId: user.hotelId },
      },
      relations: ['room', 'customer'],
      order: { createdAt: 'DESC' },
    });

    return usages.map((usage) => {
      const duration = this.calculateDuration(usage);
      const durationType =
        usage.usageType === RoomUsageType.HOURLY ? 'hour' : 'day';

      return {
        ...usage,
        duration,
        durationType,
        room: usage.room,
        customer: usage.customer,
      };
    });
  }

  async getReservations(user: ICurrentUser): Promise<RoomUsageResponseDto[]> {
    const usages = await this.roomUsageRepository.find({
      where: {
        isReservation: true,
        isClosed: false,
        room: { hotelId: user.hotelId },
      },
      relations: ['room', 'customer'],
      order: { createdAt: 'DESC' },
    });

    return usages.map((usage) => {
      const duration = this.calculateDuration(usage);
      const durationType =
        usage.usageType === RoomUsageType.HOURLY ? 'hour' : 'day';

      return {
        ...usage,
        duration,
        durationType,
        room: usage.room,
        customer: usage.customer,
      };
    }) as any;
  }

  /* ===================== EXTRAS ===================== */
  async getExtras(roomUsageId: number, user: ICurrentUser) {
    const usage = await this.roomUsageRepository.findOne({
      where: {
        id: roomUsageId,
        room: { hotelId: user.hotelId },
      },
      relations: ['room'],
    });

    if (!usage) {
      throw new NotFoundException('Room usage not found');
    }

    return this.roomUsageExtraRepository.find({
      where: { roomUsageId },
      order: { createdAt: 'ASC' },
    });
  }
  async addExtras(
    roomUsageId: number,
    dto: CreateRoomUsageExtrasDto,
    user: ICurrentUser,
  ) {
    const usage = await this.roomUsageRepository.findOne({
      where: {
        id: roomUsageId,
        room: { hotelId: user.hotelId },
        isClosed: false,
      },
      relations: ['room'],
    });

    if (!usage) {
      throw new BadRequestException('Active room usage not found');
    }

    const extras = dto.extras.map((e) =>
      this.roomUsageExtraRepository.create({
        roomUsageId,
        title: e.title,
        description: e.description,
        price: e.price,
        isDamage: e.isDamage ?? false,
      }),
    );

    return this.roomUsageExtraRepository.save(extras);
  }

  async removeExtra(id: number, user: ICurrentUser) {
    const extra = await this.roomUsageExtraRepository.findOne({
      where: { id },
      relations: ['roomUsage', 'roomUsage.room'],
    });

    if (!extra || extra.roomUsage.room.hotelId !== user.hotelId) {
      throw new NotFoundException();
    }

    if (extra.roomUsage.isClosed) {
      throw new BadRequestException('Room already closed');
    }

    await this.roomUsageExtraRepository.remove(extra);
  }

  /* ===================== RECEIPT ===================== */
  async getReceipt(roomUsageId: number, user: ICurrentUser) {
    const roomUsage = await this.roomUsageRepository.findOne({
      where: { id: roomUsageId, room: { hotelId: user.hotelId } },
      relations: ['room', 'customer', 'room.hotel'],
    });

    if (!roomUsage) throw new NotFoundException('Room usage not found');

    const orders = await this.orderRepository.find({
      where: { roomUsageId, hotelId: user.hotelId },
      relations: ['items', 'items.product', 'room', 'assignments.waiter'],
      order: { createdAt: 'ASC' },
    });

    const extras = await this.roomUsageExtraRepository.find({
      where: { roomUsageId },
    });

    return {
      roomUsage: {
        ...roomUsage,
        duration: this.calculateDuration(roomUsage),
      },
      hotel: roomUsage.room.hotel,
      extras: extras.map((e) => ({
        id: e.id,
        title: e.title,
        description: e.description,
        price: Number(e.price),
        isDamage: e.isDamage,
      })),
      orders: orders.map((o) => ({
        id: o.id,
        orderNumber: o.orderNumber,
        waiterName:
          o.assignments?.find((a) => !a.endDate)?.waiter?.name || null,
        status: o.status,
        totalPrice: o.totalPrice,
        roomNumber: o.room?.number,
        items: o.items.map((i) => ({
          id: i.id,
          productId: i.product.id,
          quantity: i.quantity,
          name: i.product.name,
        })),
        createdAt: o.createdAt,
      })),
    };
  }

  /* ===================== CHECKOUT ===================== */
  async closeRoom(
    roomUsageId: number,
    dto: CheckoutRoomDto,
    user: ICurrentUser,
  ) {
    const usage = await this.roomUsageRepository.findOne({
      where: {
        id: roomUsageId,
        isReservation: false,
        isClosed: false,
        room: { hotelId: user.hotelId },
      },
      relations: ['room'],
    });

    if (!usage) {
      throw new BadRequestException('No active usage found');
    }

    if (!usage.endTime) {
      usage.endTime = new Date();
    }

    // Base price (discount-suz)
    const basePrice = this.calculateTotalPrice({
      usageType: usage.usageType,
      startTime: usage.startTime,
      endTime: usage.endTime,
      roomPrice: usage.roomPrice,
      discount: 0, // discount-u burda çıxmırıq
    });

    const extras = await this.roomUsageExtraRepository.find({
      where: { roomUsageId: usage.id },
    });

    const extrasTotal = extras.reduce((sum, e) => sum + Number(e.price), 0);

    // Sifarişlərin cəmi
    const orders = await this.orderRepository.find({
      where: { roomUsageId: usage.id },
    });
    const ordersTotal = orders.reduce((sum, o) => sum + o.totalPrice, 0);

    // Subtotal (discount-suz)
    const subtotal = basePrice + extrasTotal + ordersTotal;

    // Total endirim
    const totalDiscount = (usage.discount || 0) + (dto.additionalDiscount || 0);

    // Validation: Endirim subtotal-dan böyük ola bilməz
    if (totalDiscount > subtotal) {
      throw new BadRequestException(
        `Endirim məbləği (${totalDiscount} AZN) ümumi məbləğdən (${subtotal} AZN) böyük ola bilməz`,
      );
    }

    usage.totalPrice = subtotal - totalDiscount;
    usage.isClosed = true;
    usage.paymentType = dto.paymentType;
    usage.paidAt = new Date();
    usage.additionalDiscount = dto.additionalDiscount || 0;
    usage.room.availability = 'cleaning';

    await this.roomRepository.save(usage.room);
    await this.roomUsageRepository.save(usage);

    await this.orderRepository
      .createQueryBuilder()
      .update()
      .set({
        paymentType: dto.paymentType,
        paidAt: new Date(),
        status: OrderStatus.READY,
      })
      .where('hotelId = :hotelId', { hotelId: user.hotelId })
      .andWhere('roomUsageId = :roomUsageId', { roomUsageId: usage.id })
      .execute();

    return usage;
  }
  /* ===================== UPDATE ===================== */
  async updateRoomUsage(
    id: number,
    dto: UpdateRoomUsageDto,
    user: ICurrentUser,
  ) {
    const usage = await this.roomUsageRepository.findOne({
      where: {
        id,
        isClosed: false,
        room: { hotelId: user.hotelId },
      },
      relations: ['room', 'customer'],
    });

    if (!usage) {
      throw new NotFoundException('Active room usage not found');
    }

    // Əgər room dəyişirsə, overlapping check et
    if (dto.roomId && dto.roomId !== usage.roomId) {
      const newRoom = await this.getRoom(dto.roomId, user.hotelId);

      const start = dto.startTime ? new Date(dto.startTime) : usage.startTime;
      const end = dto.endTime ? new Date(dto.endTime) : usage.endTime;

      await this.checkOverlapping(newRoom.id, start, end);

      usage.room.availability = 'available';
      await this.roomRepository.save(usage.room);

      newRoom.availability = usage.isReservation ? 'reserved' : 'occupied';
      await this.roomRepository.save(newRoom);

      usage.room = newRoom;
      usage.roomId = newRoom.id;
    }

    // Customer məlumatlarını yenilə
    if (dto.firstName || dto.lastName || dto.finCode || dto.phone) {
      const customer = await this.findOrCreateCustomer(dto, user);
      usage.customer = customer;
    }

    // Əsas məlumatları yenilə
    if (dto.usageType) usage.usageType = dto.usageType;
    if (dto.startTime) usage.startTime = new Date(dto.startTime);
    if (dto.endTime !== undefined) {
      usage.endTime = dto.endTime ? new Date(dto.endTime) : null;
    }
    if (dto.roomPrice) usage.roomPrice = dto.roomPrice;
    if (dto.discount !== undefined) usage.discount = dto.discount ?? 0;
    if (dto.source !== undefined) usage.source = dto.source;

    // Total price-ı yenidən hesabla
    if (usage.endTime) {
      const basePrice = this.calculateTotalPrice({
        usageType: usage.usageType,
        startTime: usage.startTime,
        endTime: usage.endTime,
        roomPrice: usage.roomPrice,
        discount: 0, // discount-u burda çıxmırıq
      });

      const extras = await this.roomUsageExtraRepository.find({
        where: { roomUsageId: usage.id },
      });
      const extrasTotal = extras.reduce((sum, e) => sum + Number(e.price), 0);

      const orders = await this.orderRepository.find({
        where: { roomUsageId: usage.id },
      });
      const ordersTotal = orders.reduce((sum, o) => sum + o.totalPrice, 0);

      const subtotal = basePrice + extrasTotal + ordersTotal;

      // Validation: Endirim subtotal-dan böyük ola bilməz
      if (usage.discount > subtotal) {
        throw new BadRequestException(
          `Endirim məbləği (${usage.discount} AZN) ümumi məbləğdən (${subtotal} AZN) böyük ola bilməz`,
        );
      }

      usage.totalPrice = subtotal - usage.discount;
    }

    return this.roomUsageRepository.save(usage);
  }

  async deleteRoomUsage(id: number, user: ICurrentUser) {
    const usage = await this.roomUsageRepository.findOne({
      where: {
        id,
        room: { hotelId: user.hotelId },
      },
      relations: ['room'],
    });

    if (!usage) {
      throw new NotFoundException('Room usage not found');
    }

    // Əgər otaq occupied/reserved idi, onu available et
    if (
      usage.room.availability === 'occupied' ||
      usage.room.availability === 'reserved'
    ) {
      usage.room.availability = 'available';
      await this.roomRepository.save(usage.room);
    }

    await this.roomUsageRepository.remove(usage);

    return { success: true, message: 'Room usage deleted successfully' };
  }

  /* ===================== OPEN FROM RESERVATION ===================== */
  async openRoomFromReservation(roomId: number, user: ICurrentUser) {
    const reservation = await this.roomUsageRepository.findOne({
      where: {
        roomId,
        isReservation: true,
        isClosed: false,
        room: { hotelId: user.hotelId },
      },
      relations: ['room'],
    });

    if (!reservation) {
      throw new NotFoundException('No active reservation found');
    }

    reservation.isReservation = false;
    reservation.room.availability = 'occupied';

    await this.roomRepository.save(reservation.room);
    return this.roomUsageRepository.save(reservation);
  }

  /* ===================== RESERVE ROOM ===================== */
  async reserveRoom(dto: CreateRoomUsageDto, user: ICurrentUser) {
    const room = await this.getRoom(dto.roomId, user.hotelId);

    // DTO-dan Date obyektinə çevir
    const start = new Date(dto.startTime);
    const end = dto.endTime ? new Date(dto.endTime) : null;

    // Overlapping check
    await this.checkOverlapping(room.id, start, end);

    const customer = await this.findOrCreateCustomer(dto, user);

    let totalPrice = 0;
    if (end) {
      // Base price (discount-suz)
      const basePrice = this.calculateTotalPrice({
        usageType: dto.usageType,
        startTime: start,
        endTime: end,
        roomPrice: dto.roomPrice,
        discount: 0,
      });

      // Discount çıx
      totalPrice = basePrice - (dto.discount || 0);

      // Validation: discount base price-dan böyük ola bilməz
      if ((dto.discount || 0) > basePrice) {
        throw new BadRequestException(
          `Endirim məbləği (${dto.discount} AZN) ümumi məbləğdən (${basePrice} AZN) böyük ola bilməz`,
        );
      }
    }

    // Insert with explicit null-safe cast for endTime
    const roomUsage = await this.roomUsageRepository
      .createQueryBuilder()
      .insert()
      .into(RoomUsage)
      .values({
        room,
        roomId: room.id,
        customer,
        usageType: dto.usageType,
        startTime: start,
        endTime: end ? end : () => 'NULL::timestamptz', // <-- burada əsas fərq
        roomPrice: dto.roomPrice,
        discount: dto.discount ?? 0,
        totalPrice,
        isReservation: true,
        isClosed: false,
        source: dto?.source,
      })
      .returning('*')
      .execute();

    room.availability = 'reserved';
    await this.roomRepository.save(room);

    return roomUsage.raw[0]; // insert edilmiş row
  }

  /* ===================== OPEN ROOM ===================== */
  async openRoom(dto: CreateRoomUsageDto, user: ICurrentUser) {
    const room = await this.getRoom(dto.roomId, user.hotelId);

    if (room.availability === 'occupied') {
      throw new BadRequestException('Room already occupied');
    }

    const customer = await this.findOrCreateCustomer(dto, user);

    const startTime = new Date();
    const endTime = this.toDate(dto.endTime);

    let totalPrice = 0;

    if (endTime) {
      const basePrice = this.calculateTotalPrice({
        usageType: dto.usageType,
        startTime,
        endTime,
        roomPrice: dto.roomPrice,
        discount: 0,
      });

      totalPrice = basePrice - (dto.discount || 0);

      if ((dto.discount || 0) > basePrice) {
        throw new BadRequestException(
          `Endirim məbləği (${dto.discount} AZN) ümumi məbləğdən (${basePrice} AZN) böyük ola bilməz`,
        );
      }
    }

    const roomUsage = this.roomUsageRepository.create({
      room,
      roomId: room.id,
      customer,
      usageType: dto.usageType,
      startTime,
      endTime: endTime,
      roomPrice: dto.roomPrice,
      discount: dto.discount ?? 0,
      totalPrice,
      isReservation: false,
      isClosed: false,
      source: dto?.source,
    });

    await this.roomUsageRepository.save(roomUsage);

    room.availability = 'occupied';
    await this.roomRepository.save(room);

    return this.roomUsageRepository.findOne({
      where: { roomId: room.id, isClosed: false, isReservation: false },
      relations: ['room', 'customer'],
      order: { createdAt: 'DESC' },
    });
  }

  /* ===================== HELPERS ===================== */
  private async getRoom(roomId: number, hotelId: number) {
    const room = await this.roomRepository.findOne({
      where: { id: roomId, hotelId },
    });
    if (!room) throw new NotFoundException('Room not found');
    return room;
  }

  private toDate(value?: string | Date | null): Date | null {
    if (!value) return null;
    return value instanceof Date ? value : new Date(value);
  }
  private async checkOverlapping(
    roomId: number,
    start: Date,
    end?: Date | null,
  ) {
    const query = this.roomUsageRepository
      .createQueryBuilder('u')
      .where('u.roomId = :roomId', { roomId })
      .andWhere('u.isClosed = false');

    if (end) {
      query.andWhere(
        '(u.endTime IS NULL OR u.endTime > :start) AND u.startTime < :end',
        { start, end },
      );
    } else {
      query.andWhere('u.endTime IS NULL OR u.endTime > :start', { start });
    }

    const count = await query.getCount();

    if (count > 0) {
      throw new BadRequestException('Room is already booked for this period');
    }
  }

  private async findOrCreateCustomer(
    dto: CreateRoomUsageDto | UpdateRoomUsageDto,
    user: ICurrentUser,
  ): Promise<Customer | undefined> {
    if (!dto.firstName || !dto.lastName) return undefined;

    if (dto.finCode) {
      const existing = await this.customerRepository.findOne({
        where: { finCode: dto.finCode, hotelId: user.hotelId },
      });

      if (existing) {
        Object.assign(existing, {
          firstName: dto.firstName,
          lastName: dto.lastName,
          phone: dto.phone,
        });
        return this.customerRepository.save(existing);
      }
    }

    return this.customerRepository.save(
      this.customerRepository.create({
        firstName: dto.firstName,
        lastName: dto.lastName,
        finCode: dto.finCode,
        phone: dto.phone,
        hotelId: user.hotelId,
      }),
    );
  }

  private calculateTotalPrice(dto: PriceCalculationInput): number {
    if (!dto.endTime) return 0;

    const start = new Date(dto.startTime).getTime();
    const end = new Date(dto.endTime).getTime();

    if (end <= start) {
      throw new BadRequestException('End time must be after start time');
    }

    let duration =
      dto.usageType === RoomUsageType.HOURLY
        ? (end - start) / 36e5
        : Math.ceil((end - start) / 864e5);

    return Math.round(dto.roomPrice * duration);
  }

  private calculateDuration(usage: RoomUsage): number {
    if (!usage.endTime) {
      const now = new Date().getTime();
      return usage.usageType === RoomUsageType.HOURLY
        ? (now - usage.startTime.getTime()) / 36e5
        : Math.ceil((now - usage.startTime.getTime()) / 864e5);
    }

    return usage.usageType === RoomUsageType.HOURLY
      ? (usage.endTime.getTime() - usage.startTime.getTime()) / 36e5
      : Math.ceil(
          (usage.endTime.getTime() - usage.startTime.getTime()) / 864e5,
        );
  }
}
