import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { UserResponseDto } from './dto/user-response.dto';
import { User } from './entities/user.entity';
import { plainToInstance } from 'class-transformer';
import { mapToUserResponse } from 'src/common/utils/map-to-user-response';
import { CreateUserDto } from './dto/create-user.dto';
import { HotelService } from 'src/hotel/hotel.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRole } from 'src/common/enums/user-role.enum';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private hotelService: HotelService,
  ) {}

  async createUser(userDto: CreateUserDto): Promise<UserResponseDto> {
    await this.hotelService.getHotelById(userDto.hotelId);
    const hashedPassword = await this.createHash(userDto.password!);

    const user = this.userRepository.create({
      ...userDto,
      password: hashedPassword,
    });
    const newUser = await this.userRepository.save(user);
    return mapToUserResponse(newUser);
  }

  async getAllUsers(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.find({ relations: ['hotel'] });

    return users.map((user) =>
      plainToInstance(
        UserResponseDto,
        { ...user, hotelName: user.hotel.name },
        {
          excludePrefixes: ['password', 'roles'],
          excludeExtraneousValues: true,
        },
      ),
    );
  }

  async getUserById(id: number): Promise<UserResponseDto> {
    if (!id) {
      throw new BadRequestException('Id must not be empty');
    }

    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return mapToUserResponse(user);
  }

  async getUserByEmail(email: string): Promise<User> {
    if (!email) {
      throw new BadRequestException('Username not be empty');
    }

    const user = await this.userRepository.findOne({
      where: { email },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateUser(
    id: number,
    userDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const existingUser = await this.userRepository.findOne({ where: { id } });
    if (!existingUser) throw new NotFoundException('User not found');

    delete userDto.password;
    const updatedUser = Object.assign(existingUser, userDto);

    const savedUser = await this.userRepository.save(updatedUser);
    return plainToInstance(UserResponseDto, savedUser, {
      excludeExtraneousValues: true,
    });
  }
  async deleteUser(id: number): Promise<void> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const result = await this.userRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('User not found');
    }
    return result.raw;
  }
  private async createHash(password: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  }
}
