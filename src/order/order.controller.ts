import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { OrderService } from './order.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderResponseDto } from './dto/order-response.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Public } from 'src/common/decorators/public.decorator';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { SingleOrderResponseDto } from './dto/single-order-response.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@ApiBearerAuth()
@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @ApiCreatedResponse({ type: OrderResponseDto })
  @ApiBody({ type: CreateOrderDto })
  @Public()
  @Post()
  createOrder(@Body() body: CreateOrderDto) {
    return this.orderService.createOrder(body);
  }

  @ApiOkResponse({ type: [OrderResponseDto] })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST, UserRole.WAITER)
  @Get()
  getAllOrders(@CurrentUser() user) {
    return this.orderService.getAllOrders(user);
  }

  @ApiOkResponse({ type: [OrderResponseDto] })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST, UserRole.WAITER)
  @Get('/room/:id')
  getAllOrdersByRoom(@Param('roomId') roomId: string, @CurrentUser() user) {
    return this.orderService.getAllOrdersByRoom(+roomId, user);
  }

  @ApiOkResponse({ type: SingleOrderResponseDto })
  @Get(':id/hotel/:hotelId')
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST, UserRole.WAITER)
  getOrderById(
    @Param('id', ParseIntPipe) id: number,
    @Param('hotelId', ParseIntPipe) hotelId: number,
  ) {
    return this.orderService.getOrderById(id, hotelId);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async updateOrder(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateOrderDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.orderService.updateOrderStatus(id, body, user);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  async deleteOrder(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.orderService.deleteOrder(id, user);
  }

  @Get('room-usage/:id')
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST, UserRole.WAITER)
  @ApiOkResponse({ type: [OrderResponseDto] })
  async getOrdersByRoomUsage(
    @Param('id', ParseIntPipe) roomUsageId: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.orderService.getOrdersByRoomUsage(roomUsageId, user);
  }
}
