import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { HotelService } from 'src/hotel/hotel.service';
import { plainToInstance } from 'class-transformer';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderResponseDto } from './dto/order-response.dto';
import { RoomService } from 'src/room/room.service';
import { ProductService } from 'src/product/product.service';
import { Addon } from 'src/product/entities/addon.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderItemResponseDto } from './dto/order-item-response.dto';
import { randomUUID } from 'crypto';
import { SingleOrderResponseDto } from './dto/single-order-response.dto';
import { SingleOrderItemResponseDto } from './dto/single-order-item-response.dto';
import { Size } from 'src/product/entities/size.entity';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderStatus } from 'src/common/enums/order-status';
import { RoomUsage } from 'src/room-usage/entities/room-usage.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    @InjectRepository(Addon)
    private addonRepository: Repository<Addon>,
    @InjectRepository(Size)
    private sizeRepository: Repository<Size>,
    @InjectRepository(RoomUsage)
    private roomUsageRepository: Repository<RoomUsage>,

    private hotelService: HotelService,
    private roomService: RoomService,
    private productService: ProductService,
  ) {}

  async createOrder(orderDto: CreateOrderDto): Promise<OrderResponseDto> {
    const { hotelId, roomId, items, status } = orderDto;

    await this.hotelService.getHotelById(hotelId);

    // 1. Cari aktiv room usage tapmaq
    const usage = await this.roomUsageRepository.findOne({
      where: { roomId, room: { hotelId }, isClosed: false },
      order: { createdAt: 'DESC' }, // son aktiv usage
    });

    if (!usage) {
      throw new NotFoundException(
        'No active or reserved RoomUsage found for this room',
      );
    }

    const roomUsageId = usage.id;

    // 2. Order yaratmaq
    const uuid = randomUUID();
    const orderNumber = `ORD-${uuid.slice(0, 8).toUpperCase()}`;

    const order = this.orderRepository.create({
      hotelId,
      roomId,
      roomUsageId,
      status: status || OrderStatus.PENDING,
      items: [],
      orderNumber,
    });

    // 3. Order items
    let totalPrice = 0;
    for (const item of items) {
      const product = await this.productService.getProductById(
        item.productId,
        hotelId,
      );

      const addons = item.addonIds?.length
        ? await this.addonRepository.findBy({ id: In(item.addonIds) })
        : [];

      const size = await this.sizeRepository.findOne({
        where: { id: item.size },
      });

      const addonTotal = addons.reduce(
        (sum, addon) => sum + (addon.price || 0) + (size?.price || 0),
        0,
      );

      const itemPrice = ((product.price || 0) + addonTotal) * item.quantity;
      totalPrice += itemPrice;

      const orderItem = this.orderItemRepository.create({
        product,
        addons,
        quantity: item?.quantity,
        note: item?.note,
        totalPrice: itemPrice,
        size,
        spicy: item?.spicy,
      } as any);

      order.items.push(orderItem as any);
    }

    order.totalPrice = totalPrice;

    const newOrder = await this.orderRepository.save(order);

    return plainToInstance(OrderResponseDto, newOrder, {
      excludeExtraneousValues: true,
    });
  }

  async getAllOrders({ hotelId }: ICurrentUser): Promise<OrderResponseDto[]> {
    await this.hotelService.getHotelById(hotelId);
    const orders = await this.orderRepository.find({
      where: {
        hotelId,
      },
      relations: ['items', 'items.product', 'room', 'assignments.waiter'],
    });

    return orders?.map((order) => {
      const activeAssignment = order.assignments?.find((a) => !a.endDate);
      const waiterName = activeAssignment?.waiter.name || null;
      const roomNumber = order?.room.number;
      const items = order?.items.map((item) => {
        return {
          id: item.id,
          productId: item.product.id,
          quantity: item.quantity,
          name: item.product.name,
        } as OrderItemResponseDto;
      });
      return plainToInstance(
        OrderResponseDto,
        {
          ...order,
          waiterName,
          roomNumber,
          items,
        },
        {
          excludeExtraneousValues: true,
        },
      );
    });
  }

  async getOrdersByRoomUsage(roomUsageId: number, { hotelId }: ICurrentUser) {
    const orders = await this.orderRepository.find({
      where: { roomUsageId, hotelId },
      relations: [
        'items',
        'items.product',
        'items.addons',
        'items.size',
        'room',
      ],
    });

    return orders.map((order) =>
      plainToInstance(OrderResponseDto, order, {
        excludeExtraneousValues: true,
      }),
    );
  }

  async getAllOrdersByRoom(
    roomId: number,
    { hotelId }: ICurrentUser,
  ): Promise<OrderResponseDto[]> {
    await this.hotelService.getHotelById(hotelId);
    this.roomService.getRoomById(roomId, { hotelId } as ICurrentUser);
    const orders = await this.orderRepository.find({
      where: {
        hotelId,
        roomId,
      },
    });

    return orders?.map((room) => {
      return plainToInstance(OrderResponseDto, room, {
        excludeExtraneousValues: true,
      });
    });
  }

  async getOrderById(
    id: number,
    hotelId: number,
  ): Promise<SingleOrderResponseDto> {
    await this.hotelService.getHotelById(hotelId);
    const order = await this.orderRepository.findOne({
      where: {
        id,
        hotelId,
      },
      relations: [
        'items',
        'items.product',
        'items.addons',
        'items.size',
        'room',
        'assignments.waiter',
      ],
    });

    if (!order) throw new NotFoundException('Order not found');

    const activeAssignment = order.assignments?.find((a) => !a.endDate);
    const waiterName = activeAssignment?.waiter?.name || null;
    const waiterId = activeAssignment?.waiter?.id || null;

    const roomNumber = order?.room.number;
    const items = order?.items.map((item) => {
      const { id, quantity, size, spicy, note, addons, product, totalPrice } =
        item;
      const addonNames = addons?.map((addon) => addon.name);
      return {
        id: id,
        productId: product?.id,
        name: product?.name,
        price: product?.price,
        size: size?.name,
        note,
        totalPrice,
        addons: addonNames,
        spicy,
        quantity,
      } as SingleOrderItemResponseDto;
    });
    return plainToInstance(
      SingleOrderResponseDto,
      {
        ...order,
        roomNumber,
        waiterName,
        waiterId,
        items,
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async updateOrderStatus(
    id: number,
    orderDto: UpdateOrderDto,
    { hotelId }: ICurrentUser,
  ): Promise<boolean> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const order = await this.orderRepository.findOne({
      where: {
        id,
        hotelId,
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    const updatedProduct = Object.assign(order, orderDto);

    const savedProduct = await this.orderRepository.save(updatedProduct);
    if (savedProduct) {
      return true;
    }
    return false;
  }

  async deleteOrder(id: number, { hotelId }: ICurrentUser): Promise<void> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const result = await this.orderRepository.delete({ id, hotelId });
    if (result.affected === 0) {
      throw new NotFoundException('Order not found');
    }
    return result.raw;
  }
}
