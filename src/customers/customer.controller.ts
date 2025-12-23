import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { CustomerResponseDto } from './dto/customer-response.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';

@ApiTags('Customers')
@ApiBearerAuth()
@Controller('customers')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Post()
  @ApiCreatedResponse({ type: CustomerResponseDto })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiBody({ type: CreateCustomerDto })
  async createCustomer(
    @Body() dto: CreateCustomerDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    const customer = await this.customerService.create(dto, user);
    return customer;
  }

  @Get()
  @ApiOkResponse({ type: [CustomerResponseDto] })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async getAllCustomers(@CurrentUser() user: ICurrentUser) {
    return this.customerService.findAll(user);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiOkResponse({ type: CustomerResponseDto })
  async getCustomerById(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.customerService.findById(id, user);
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateCustomerDto })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  @ApiOkResponse({ type: CustomerResponseDto })
  async updateCustomer(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCustomerDto,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.customerService.update(id, dto, user);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @Roles(UserRole.ADMIN, UserRole.RECEPTIONIST)
  async deleteCustomer(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: ICurrentUser,
  ) {
    return this.customerService.delete(id, user);
  }
}
