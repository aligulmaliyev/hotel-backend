import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { CreateRoomUsageDto } from 'src/room-usage/dto/create-room-usage.dto';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
  ) {}

  
  async create(dto: CreateCustomerDto, user: ICurrentUser) {
    const customer = this.customerRepository.create({
      ...dto,
      hotelId: user.hotelId, // hotel-based
    });
    return this.customerRepository.save(customer);
  }

  async findAll(user: ICurrentUser) {
    return this.customerRepository.find({
      where: { hotelId: user.hotelId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: number, user: ICurrentUser) {
    const customer = await this.customerRepository.findOne({
      where: { id, hotelId: user.hotelId },
    });
    if (!customer) throw new NotFoundException('Customer not found');
    return customer;
  }

  async update(
    id: number,
    dto: UpdateCustomerDto,
    user: ICurrentUser,
  ) {
    const customer = await this.findById(id, user);
    Object.assign(customer, dto);
    return this.customerRepository.save(customer);
  }

  async delete(id: number, user: ICurrentUser) {
    const result = await this.customerRepository.delete({
      id,
      hotelId: user.hotelId,
    });
    if (result.affected === 0) throw new NotFoundException('Customer not found');
    return result;
  }
}
