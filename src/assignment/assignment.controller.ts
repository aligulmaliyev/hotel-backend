import { Controller, Post, Body, Get } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { ApiBearerAuth, ApiBody, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { UserRole } from 'src/common/enums/user-role.enum';
import { Roles } from 'src/common/decorators/roles.decorator';
import { AssignmentResponseDto } from './dto/assignment-response.dto';
import { CreateRoomAssignmentDto } from './dto/create-room-assignment.dto';
import { CreateOrderAssignmentDto } from './dto/create-order-assignment.dto';
import { CreateRoomUsageAssignmentDto } from 'src/room-usage/dto/create-room-usage-assignment.dto';
import { WaiterAvailabilityResponseDto } from './dto/waiter-availability-response.dto';

@ApiBearerAuth()
@Roles(UserRole.ADMIN)
@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService,) {}

  @ApiCreatedResponse({ type: AssignmentResponseDto })
  @ApiBody({ type: CreateRoomAssignmentDto })
  @Post('/room')
  createAssignmentForRoom(
    @Body() dto: CreateRoomAssignmentDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.assignmentService.createAssignmentForRoom(dto, user);
  }

  @ApiCreatedResponse({ type: AssignmentResponseDto })
  @ApiBody({ type: CreateOrderAssignmentDto })
  @Post('/order')
  createAssignmentForOrder(
    @Body() dto: CreateOrderAssignmentDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.assignmentService.createAssignmentForOrder(dto, user);
  }

  @Post('/room-usage')
  @Roles(UserRole.ADMIN)
  @ApiBody({ type: CreateRoomUsageAssignmentDto })
  @ApiCreatedResponse({ type: AssignmentResponseDto })
  assignWaiterToRoomUsage(
    @Body() dto: CreateRoomUsageAssignmentDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.assignmentService.assignWaiterToRoomUsage(dto, user);
  }

  @ApiOkResponse({ type: [WaiterAvailabilityResponseDto] })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @Get('/waiters/availability')
  getWaitersAvailability(@CurrentUser() user: ICurrentUser) {
    return this.assignmentService.getWaitersWithAvailability(user.hotelId);
  }
}
