import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiTags,
  ApiOkResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { RoomUsageService } from './room-usage.service';
import { CreateRoomUsageDto } from './dto/create-room-usage.dto';
import { RoomUsageResponseDto } from './dto/room-usage-response.dto';
import { plainToInstance } from 'class-transformer';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { OrderService } from 'src/order/order.service';
import { CreateRoomUsageExtrasDto } from './dto/create-room-usage-extras.dto';
import { ReceiptDto } from './dto/receipt.dto';
import { RoomUsageExtraResponseDto } from './dto/room-usage-extra-response.dto';
import { CheckoutRoomDto } from './dto/checkout-room.dto';
import { UpdateRoomUsageDto } from './dto/update-room-usage.dto';

@ApiTags('Room Usage')
@ApiBearerAuth()
@Controller('room-usage')
export class RoomUsageController {
  constructor(
    private readonly roomUsageService: RoomUsageService,
    private readonly orderService: OrderService,
  ) {}

  @Post('open')
  @ApiOperation({ summary: 'Check-in / Open room' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiBody({ type: CreateRoomUsageDto })
  @ApiOkResponse({ type: RoomUsageResponseDto })
  async openRoom(
    @Body() dto: CreateRoomUsageDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    const usage = await this.roomUsageService.openRoom(dto, user);
    return plainToInstance(RoomUsageResponseDto, usage, {
      excludeExtraneousValues: true,
    });
  }

  @Post('reserve')
  @ApiOperation({ summary: 'Reserve room' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiBody({ type: CreateRoomUsageDto })
  @ApiOkResponse({ type: RoomUsageResponseDto })
  async reserveRoom(
    @Body() dto: CreateRoomUsageDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    const usage = await this.roomUsageService.reserveRoom(dto, user);
    return plainToInstance(RoomUsageResponseDto, usage, {
      excludeExtraneousValues: true,
    });
  }

  @Post('close/:roomUsageId')
  @ApiOperation({ summary: 'Checkout / Close room' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiParam({ name: 'roomUsageId', type: Number, example: 3 })
  @ApiBody({ type: CheckoutRoomDto })
  @ApiOkResponse({ schema: { example: { success: true } } })
  async closeRoom(
    @Param('roomUsageId', ParseIntPipe) roomUsageId: number,
    @Body() dto: CheckoutRoomDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomUsageService.closeRoom(roomUsageId, dto, user);
  }

  @Get('current-guests')
  @ApiOperation({ summary: 'Cari qonaqların siyahısı' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiOkResponse({ type: [RoomUsageResponseDto] })
  async getCurrentGuests(@CurrentUser() user: ICurrentUser) {
    const guests = await this.roomUsageService.getCurrentGuests(user);
    return plainToInstance(RoomUsageResponseDto, guests, {
      excludeExtraneousValues: true,
    });
  }

  @Get('reservations')
  @ApiOperation({ summary: 'Rezervasiyaların siyahısı' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiOkResponse({ type: [RoomUsageResponseDto] })
  async getReservations(@CurrentUser() user: ICurrentUser) {
    const reservations = await this.roomUsageService.getReservations(user);
    return plainToInstance(RoomUsageResponseDto, reservations, {
      excludeExtraneousValues: true,
    });
  }

  @Get('closed')
  @ApiOperation({ summary: 'Close olmuş otaqların siyahısı' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiOkResponse({ type: [RoomUsageResponseDto] })
  async getClosedRoomUsages(@CurrentUser() user: ICurrentUser) {
    const closedUsages = await this.roomUsageService.getClosedRoomUsages(user);
    return plainToInstance(RoomUsageResponseDto, closedUsages, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id/extras')
  @ApiOperation({ summary: 'Room usage extras list' })
  @ApiOkResponse({ type: [RoomUsageExtraResponseDto] })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async getExtras(
    @Param('id', ParseIntPipe) roomUsageId: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    const extras = await this.roomUsageService.getExtras(roomUsageId, user);

    return plainToInstance(RoomUsageExtraResponseDto, extras, {
      excludeExtraneousValues: true,
    });
  }

  @Post(':id/extras')
  @ApiOperation({ summary: 'Add extra service / damage' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async addExtra(
    @Param('id') roomUsageId: number,
    @Body() dto: CreateRoomUsageExtrasDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomUsageService.addExtras(roomUsageId, dto, user);
  }

  @Delete(':id/extra')
  @ApiOperation({ summary: 'Remove extra service / damage' })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async removeExtra(
    @Param('id') roomUsageExtraId: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomUsageService.removeExtra(roomUsageExtraId, user);
  }

  @Post('checkin/:roomId')
  @ApiOperation({ summary: 'Check-in from existing reservation' })
  @ApiParam({ name: 'roomId', type: Number, example: 1 })
  @ApiOkResponse({ type: RoomUsageResponseDto })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async checkinReservation(
    @Param('roomId', ParseIntPipe) roomId: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    const usage = await this.roomUsageService.openRoomFromReservation(
      roomId,
      user,
    );
    return plainToInstance(RoomUsageResponseDto, usage, {
      excludeExtraneousValues: true,
    });
  }

  @Get('receipt/:id')
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: ReceiptDto })
  async getReceipt(
    @Param('id', ParseIntPipe) roomUsageId: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomUsageService.getReceipt(roomUsageId, user);
  }
  @Patch(':id')
  @ApiOperation({ summary: 'Update room usage' })
  @Roles(UserRole.ADMIN)
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateRoomUsageDto })
  @ApiOkResponse({ type: RoomUsageResponseDto })
  async updateRoomUsage(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRoomUsageDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    const usage = await this.roomUsageService.updateRoomUsage(id, dto, user);
    return plainToInstance(RoomUsageResponseDto, usage, {
      excludeExtraneousValues: true,
    });
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Delete room usage' })
  @Roles(UserRole.ADMIN)
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ schema: { example: { success: true } } })
  async deleteRoomUsage(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomUsageService.deleteRoomUsage(id, user);
  }
}
