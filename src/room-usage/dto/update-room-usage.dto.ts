import { PartialType } from '@nestjs/swagger';
import { CreateRoomUsageDto } from './create-room-usage.dto';

export class UpdateRoomUsageDto extends PartialType(CreateRoomUsageDto) {
}