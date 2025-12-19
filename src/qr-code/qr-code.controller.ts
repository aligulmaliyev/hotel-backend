import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { QRCodeService } from './qr-code.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { CreateQRCodeDto } from './dto/create-qr-code.dto';
import { QRCodeResponseDto } from './dto/qr-code-response.dto';
import { Public } from 'src/common/decorators/public.decorator';

@ApiBearerAuth()
@ApiTags('QR Codes')
@Controller('qr-codes')
export class QRCodeController {
  constructor(private roomService: QRCodeService) {}

  @ApiCreatedResponse({ type: QRCodeResponseDto })
  @ApiBody({ type: CreateQRCodeDto })
  @Roles(UserRole.ADMIN)
  @Post()
  createQRCode(@Body() body: CreateQRCodeDto, @CurrentUser() user) {
    return this.roomService.createQRCode(body, user);
  }

  @ApiOkResponse({ type: QRCodeResponseDto })
  @Public()
  @Get(':id')
  getQRCodeById(@Param('id') id: string) {
    return this.roomService.getQRCodeById(id);
  }

  @ApiOkResponse({ type: QRCodeResponseDto })
  @Roles(UserRole.ADMIN)
  @Get('/room/:id')
  getQRCodeByRoomId(@Param('id') id: string) {
    return this.roomService.getQRCodeByRoomId(+id);
  }
}
