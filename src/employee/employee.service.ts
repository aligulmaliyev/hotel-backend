import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { HotelService } from 'src/hotel/hotel.service';
import { UserRole } from 'src/common/enums/user-role.enum';
import { plainToInstance } from 'class-transformer';
import { EmployeeResponseDto } from './dto/employee-response.dto';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { GroupedEmployeeResponseDto } from './dto/grouped-employee-response.dto';
import { UserResponseDto } from 'src/user/dto/user-response.dto';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly hotelService: HotelService,
  ) {}

  private async hashPassword(password: string) {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(password, salt);
  }

  async create(dto: CreateEmployeeDto): Promise<EmployeeResponseDto> {
    await this.hotelService.getHotelById(dto.hotelId);

    if (
      dto.roles.includes(UserRole.CUSTOMER) ||
      dto.roles.includes(UserRole.ADMIN) ||
      dto.roles.includes(UserRole.SUPER_ADMIN)
    ) {
      throw new BadRequestException('Invalid employee role');
    }

    const password = await this.hashPassword(dto.password);

    const employee = this.userRepository.create({
      ...dto,
      password,
    });

    const saved = await this.userRepository.save(employee);

    return plainToInstance(EmployeeResponseDto, {
      ...saved,
      hotelName: saved.hotel?.name,
    });
  }

  async findAll(hotelId: number): Promise<EmployeeResponseDto[]> {
    const users = await this.userRepository.find({
      where: { hotelId },
      relations: ['hotel'],
    });

    return users
      .filter(
        (u) =>
          !u.roles.includes(UserRole.ADMIN) &&
          !u.roles.includes(UserRole.SUPER_ADMIN) &&
          !u.roles.includes(UserRole.CUSTOMER),
      )
      .map((u) =>
        plainToInstance(EmployeeResponseDto, {
          ...u,
          hotelName: u.hotel?.name,
        }),
      );
  }

  async getGroupedEmployees(
    hotelId: number,
  ): Promise<GroupedEmployeeResponseDto> {
    const users = await this.userRepository.find({
      where: { hotelId },
      relations: ['hotel'],
    });

    const grouped: GroupedEmployeeResponseDto = {
      receptionists: [],
      waiters: [],
    };

    for (const user of users) {
      if (
        user.roles.includes(UserRole.ADMIN) ||
        user.roles.includes(UserRole.SUPER_ADMIN) ||
        user.roles.includes(UserRole.CUSTOMER)
      ) {
        continue;
      }

      const dto: EmployeeResponseDto = {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        accountStatus: user.accountStatus,
        roles: user.roles,
        hotelId: user.hotelId,
        hotelName: user.hotel?.name,
      };

      if (user.roles.includes(UserRole.RECEPTIONIST)) {
        grouped.receptionists.push(dto);
      }

      if (user.roles.includes(UserRole.WAITER)) {
        grouped.waiters.push(dto);
      }
    }

    return grouped;
  }

  async findOne(id: number, hotelId: number): Promise<EmployeeResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id, hotelId },
      relations: ['hotel'],
    });

    if (!user) throw new NotFoundException('Employee not found');

    return plainToInstance(EmployeeResponseDto, {
      ...user,
      hotelName: user.hotel?.name,
    });
  }

  async update(
    id: number,
    dto: UpdateEmployeeDto,
    hotelId: number,
  ): Promise<EmployeeResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id, hotelId },
    });

    if (!user) throw new NotFoundException('Employee not found');

    if (dto.password) {
      dto.password = await this.hashPassword(dto.password);
    }

    Object.assign(user, dto);
    const saved = await this.userRepository.save(user);

    return plainToInstance(EmployeeResponseDto, saved);
  }

  async remove(id: number, hotelId: number): Promise<void> {
    const result = await this.userRepository.delete({ id, hotelId });
    if (result.affected === 0) {
      throw new NotFoundException('Employee not found');
    }
  }
}
