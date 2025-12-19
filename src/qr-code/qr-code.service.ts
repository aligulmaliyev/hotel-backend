import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HotelService } from 'src/hotel/hotel.service';
import { plainToInstance } from 'class-transformer';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { QRCode } from './entities/qr-code.entity';
import { CreateQRCodeDto } from './dto/create-qr-code.dto';
import { QRCodeResponseDto } from './dto/qr-code-response.dto';
import { RoomService } from 'src/room/room.service';

@Injectable()
export class QRCodeService {
  constructor(
    @InjectRepository(QRCode)
    private qrCodeRepository: Repository<QRCode>,
    private hotelService: HotelService,
    private roomService: RoomService,
  ) {}

  async createQRCode(
    qrCodeDto: CreateQRCodeDto,
    currentUser: ICurrentUser,
  ): Promise<QRCodeResponseDto> {
    const { hotelId } = currentUser;
    const { roomId } = qrCodeDto;
    await this.hotelService.getHotelById(hotelId);
    await this.roomService.getRoomById(roomId, currentUser);

    const qrCode = this.qrCodeRepository.create({
      hotelId,
      roomId,
    });

    const newQRCode = await this.qrCodeRepository.save(qrCode);

    return plainToInstance(QRCodeResponseDto, newQRCode, {
      excludeExtraneousValues: true,
    });
  }

  async getQRCodeById(id: string): Promise<QRCodeResponseDto> {
    if (!id) throw new BadRequestException('Id must not be empty');

    const qrCode = await this.qrCodeRepository.findOne({
      where: { id },
      relations: ['hotel'],
    });

    if (!qrCode) throw new NotFoundException('QRCode not found');

    return plainToInstance(
      QRCodeResponseDto,
      { ...qrCode, hotelName: qrCode?.hotel.name, isOrderable: qrCode.hotel.isOrderable },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async getQRCodeByRoomId(roomId: number): Promise<QRCodeResponseDto> {
    if (!roomId) throw new BadRequestException('Id must not be empty');

    const qrCode = await this.qrCodeRepository.findOne({
      where: { roomId },
    });

    if (!qrCode) throw new NotFoundException('QRCode not found');

    return plainToInstance(QRCodeResponseDto, qrCode, {
      excludeExtraneousValues: true,
    });
  }
}
