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
import { RoomService } from './room.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { RoomListResponseDto } from './dto/room-list-item.dto';
import { CreateRoomDto } from './dto/create-room.dto';
import { RoomResponseDto } from './dto/room-response.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@ApiBearerAuth()
@Controller('rooms')
export class RoomController {
  constructor(private roomService: RoomService) {}

  @ApiCreatedResponse({ type: RoomListResponseDto })
  @Roles(UserRole.ADMIN)
  @ApiBody({ type: CreateRoomDto })
  @Post()
  createRoom(@Body() body: CreateRoomDto, @CurrentUser() user) {
    return this.roomService.createRoom(body, user);
  }

  @ApiOkResponse({ type: [RoomListResponseDto] })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @Get()
  getAllRooms(@CurrentUser() user) {
    return this.roomService.getAllRooms(user);
  }

  @ApiOkResponse({ type: RoomResponseDto })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @Get(':id')
  getRoomById(@Param('id') id: string, @CurrentUser() user) {
    return this.roomService.getRoomById(+id, user);
  }
  @Put(':id')
  @Roles(UserRole.ADMIN,UserRole.RECEPTIONIST)
  async updateRoom(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRoomDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomService.updateRoom(id, body, user);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  async deleteRoom(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.roomService.deleteRoom(id, user);
  }
}
