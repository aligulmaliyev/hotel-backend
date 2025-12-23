import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, SelectQueryBuilder } from 'typeorm';

import { Room } from 'src/room/entities/room.entity';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';
import { RoomUsageExtra } from 'src/room-usage/entities/room-usage-extra.entity';
import { Order } from 'src/order/entities/order.entity';

import { ReportsFilterDto } from './dto/reports-filter.dto';
import { SalesReportDto } from './dto/room-sales.dto';
import { RoomDetailDto, RoomReportDto } from './dto/room-report.dto';
import { PaymentType } from 'src/common/enums/payment-type.enum';

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,

    @InjectRepository(RoomUsage)
    private readonly roomUsageRepository: Repository<RoomUsage>,

    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(RoomUsageExtra)
    private readonly roomUsageExtraRepository: Repository<RoomUsageExtra>,
  ) {}

  /* ================= DATE FILTER ================= */
  private applyUsageDateFilters(
    qb: SelectQueryBuilder<RoomUsage>,
    startDate?: string,
    endDate?: string,
  ) {
    if (startDate) {
      qb.andWhere('usage.startTime >= :startDate::timestamptz', { startDate });
    }
    if (endDate) {
      qb.andWhere('usage.endTime <= :endDate::timestamptz', { endDate });
    }
    return qb;
  }

  /* ================= ROOM REPORT ================= */
  async getRoomReport(
    hotelId: number,
    filter?: ReportsFilterDto,
  ): Promise<RoomReportDto> {
    const { startDate, endDate, paymentType } = filter || {};

    const rooms = await this.roomRepository.find({ where: { hotelId } });

    const statusCount = rooms.reduce(
      (acc, room) => {
        acc[room.availability] = (acc[room.availability] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    /* ---------- CLOSED USAGES ---------- */
    let usageQb = this.roomUsageRepository
      .createQueryBuilder('usage')
      .leftJoinAndSelect('usage.room', 'room')
      .where('room.hotelId = :hotelId', { hotelId })
      .andWhere('usage.isClosed = true');

    usageQb = this.applyUsageDateFilters(usageQb, startDate, endDate);

    if (paymentType) {
      usageQb.andWhere('usage.paymentType = :paymentType', { paymentType });
    }

    const closedUsages = await usageQb.getMany();
    const usageIds = closedUsages.map((u) => Number(u.id));

    /* ---------- ORDERS AGG ---------- */
    const ordersAgg = usageIds.length
      ? await this.orderRepository
          .createQueryBuilder('o')
          .select('o.roomUsageId', 'roomUsageId')
          .addSelect('SUM(o.totalPrice)', 'sum')
          .where('o.hotelId = :hotelId', { hotelId })
          .andWhere('o.roomUsageId = ANY(:usageIds)', { usageIds })
          .groupBy('o.roomUsageId')
          .getRawMany<{ roomUsageId: string; sum: string }>()
      : [];

    const orderSumByUsage = new Map<number, number>();
    ordersAgg.forEach((r) =>
      orderSumByUsage.set(Number(r.roomUsageId), Number(r.sum) || 0),
    );

    /* ---------- EXTRAS AGG ---------- */
    const extrasAgg = usageIds.length
      ? await this.roomUsageExtraRepository
          .createQueryBuilder('e')
          .select('e.roomUsageId', 'roomUsageId')
          .addSelect('SUM(CAST(e.price as numeric))', 'sum')
          .where('e.roomUsageId = ANY(:usageIds)', { usageIds })
          .groupBy('e.roomUsageId')
          .getRawMany<{ roomUsageId: string; sum: string }>()
      : [];

    const extraSumByUsage = new Map<number, number>();
    extrasAgg.forEach((r) =>
      extraSumByUsage.set(Number(r.roomUsageId), Number(r.sum) || 0),
    );

    /* ---------- TOTAL REVENUE ---------- */
    let totalRevenue = 0;
    for (const usage of closedUsages) {
      const usageRevenue = Math.max(0, usage.totalPrice || 0); // mənfi dəyərləri 0 et
      const orderRevenue = orderSumByUsage.get(usage.id) || 0;
      const extraRevenue = extraSumByUsage.get(usage.id) || 0;

      totalRevenue += usageRevenue + orderRevenue + extraRevenue;
    }

    /* ---------- MOST USED ROOM TYPE ---------- */
    const typeCount: Record<string, number> = {};
    for (const usage of closedUsages) {
      const room = rooms.find((r) => r.id === usage.roomId);
      if (!room) continue;
      typeCount[room.type] = (typeCount[room.type] || 0) + 1;
    }

    let mostUsedRoomType: string | undefined;
    let mostUsedRoomCount = 0;
    for (const [type, count] of Object.entries(typeCount)) {
      if (count > mostUsedRoomCount) {
        mostUsedRoomType = type;
        mostUsedRoomCount = count;
      }
    }

    /* ---------- OCCUPANCY RATE ---------- */
    // Mövcud otaqlar (maintenance istisna olunur)
    const availableForBooking = rooms.filter(
      (r) => r.availability !== 'maintenance',
    ).length;

    // Seçilmiş tarix aralığında istifadə olunan unikal otaqlar
    const uniqueUsedRooms = new Set(closedUsages.map((u) => u.roomId));
    const usedRoomsCount = uniqueUsedRooms.size;

    // Occupancy Rate hesabla
    const occupancyRate =
      availableForBooking > 0
        ? Math.round((usedRoomsCount / availableForBooking) * 100)
        : 0;

    /* ---------- ROOM DETAILS ---------- */
    const roomsDetails: RoomDetailDto[] = rooms.map((room) => {
      const lastUsage = closedUsages
        .filter((u) => u.roomId === room.id)
        .sort(
          (a, b) => (b.endTime?.getTime() || 0) - (a.endTime?.getTime() || 0),
        )[0];

      return {
        id: room.id,
        number: room.number.toString(),
        floor: room.floor,
        type: room.type,
        status: room.availability,
        lastUsage: lastUsage
          ? {
              startTime: lastUsage.startTime,
              endTime: lastUsage.endTime ?? null,
              totalPrice: Math.max(0, lastUsage.totalPrice || 0), // mənfi dəyərləri 0 et
              paymentType: ((lastUsage as any).paymentType ??
                null) as PaymentType | null,
            }
          : undefined,
      };
    });

    return {
      totalRooms: rooms.length,
      availableRooms: statusCount['available'] || 0,
      occupiedRooms: statusCount['occupied'] || 0,
      cleaningRooms: statusCount['cleaning'] || 0,
      maintenanceRooms: statusCount['maintenance'] || 0,
      reservedRooms: statusCount['reserved'] || 0,
      totalRevenue,
      mostUsedRoomType,
      mostUsedRoomCount,
      occupancyRate,
      rooms: roomsDetails,
    };
  }

  /* ================= SALES REPORT ================= */
  async getSalesReport(
    hotelId: number,
    filter?: ReportsFilterDto,
  ): Promise<SalesReportDto> {
    const { startDate, endDate, paymentType } = filter || {};

    let usageQb = this.roomUsageRepository
      .createQueryBuilder('usage')
      .leftJoinAndSelect('usage.room', 'room')
      .where('room.hotelId = :hotelId', { hotelId })
      .andWhere('usage.isClosed = true');

    usageQb = this.applyUsageDateFilters(usageQb, startDate, endDate);

    if (paymentType) {
      usageQb.andWhere('usage.paymentType = :paymentType', { paymentType });
    }

    const closedUsages = await usageQb.getMany();
    const usageIds = closedUsages.map((u) => Number(u.id));

    /* ---------- ORDERS ---------- */
    const orders = usageIds.length
      ? await this.orderRepository
          .createQueryBuilder('o')
          .leftJoinAndSelect('o.items', 'items')
          .leftJoinAndSelect('items.product', 'product')
          .where('o.hotelId = :hotelId', { hotelId })
          .andWhere('o.roomUsageId = ANY(:usageIds)', { usageIds })
          .getMany()
      : [];

    /* ---------- EXTRAS ---------- */
    const extras = usageIds.length
      ? await this.roomUsageExtraRepository.find({
          where: { roomUsageId: In(usageIds) },
        })
      : [];

    /* ---------- TOTALS ---------- */
    const roomRevenue = closedUsages.reduce(
      (s, u) => s + Math.max(0, u.totalPrice || 0), // mənfi dəyərləri 0 et
      0,
    );
    const totalDiscounts = closedUsages.reduce(
      (s, u) => s + (u.discount || 0),
      0,
    );
    const ordersRevenue = orders.reduce((s, o) => s + (o.totalPrice || 0), 0);
    const extrasRevenue = extras.reduce(
      (s, e: any) => s + Number(e.price || 0),
      0,
    );

    return {
      totalRevenue: roomRevenue + ordersRevenue + extrasRevenue,
      totalDiscounts,
      rooms: closedUsages.map((u) => ({
        roomNumber: u.room.number.toString(),
        floor: u.room.floor,
        type: u.room.type,
        status: u.room.availability,
        lastUsage: {
          startTime: u.startTime,
          endTime: u.endTime ?? null,
          roomPrice: u.roomPrice,
          discount: u.discount || 0,
          totalPrice: Math.max(0, u.totalPrice || 0), // mənfi dəyərləri 0 et
          paymentType: ((u as any).paymentType ?? null) as PaymentType | null,
        },
      })),
      orders: orders.map((o) => ({
        orderNumber: o.orderNumber,
        paymentType: ((o as any).paymentType ?? null) as PaymentType | null,
        items: (o.items || []).map((i: any) => ({
          name: i.product?.name,
          quantity: i.quantity,
          price: i.totalPrice,
        })),
        totalPrice: o.totalPrice || 0,
      })),
      extras: extras.map((e: any) => ({
        title: e.title,
        price: Number(e.price || 0),
        isDamage: !!e.isDamage,
      })),
    };
  }
}