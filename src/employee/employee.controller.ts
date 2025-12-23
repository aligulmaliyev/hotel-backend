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
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { EmployeeService } from './employee.service';
import { EmployeeResponseDto } from './dto/employee-response.dto';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { GroupedEmployeeResponseDto } from './dto/grouped-employee-response.dto';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@ApiTags('Employees')
@ApiBearerAuth()
@Roles(UserRole.ADMIN)
@Controller('employees')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @ApiCreatedResponse({ type: EmployeeResponseDto })
  @ApiBody({ type: CreateEmployeeDto })
  @Post()
  create(
    @Body() body: CreateEmployeeDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.employeeService.create({
      ...body,
      hotelId: user.hotelId, // ✅ ONLY FROM TOKEN
    });
  }

  @ApiOkResponse({ type: [EmployeeResponseDto] })
  @Get()
  findAll(@CurrentUser() user: ICurrentUser) {
    return this.employeeService.findAll(user.hotelId);
  }

  @ApiOkResponse({ type: GroupedEmployeeResponseDto })
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.RECEPTIONIST)
  @Get('grouped')
  getGroupedEmployees(@CurrentUser() user: ICurrentUser) {
    return this.employeeService.getGroupedEmployees(user.hotelId);
  }

  @ApiOkResponse({ type: EmployeeResponseDto })
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.employeeService.findOne(id, user.hotelId);
  }

  @ApiOkResponse({ type: EmployeeResponseDto })
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateEmployeeDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.employeeService.update(id, body, user.hotelId);
  }

  @ApiOkResponse()
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.employeeService.remove(id, user.hotelId);
  }
}
