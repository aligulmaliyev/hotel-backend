import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { ReportService } from './reports.service';
import { ICurrentUser } from 'src/common/types/CurrentUser';
import { RoomReportDto } from './dto/room-report.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { SalesReportDto } from './dto/room-sales.dto';
import { ReportsFilterDto } from './dto/reports-filter.dto';

@ApiTags('Reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get('rooms')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get rooms report with stats' })
  @ApiOkResponse({ type: RoomReportDto })
  async getRoomReport(
    @CurrentUser() user: ICurrentUser,
    @Query() filter: ReportsFilterDto,
  ) {
    return this.reportService.getRoomReport(user.hotelId, filter);
  }

  @Get('sales')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get sales report with stats' })
  @ApiOkResponse({ type: SalesReportDto })
  async getSalesReport(
    @CurrentUser() user: ICurrentUser,
    @Query() filter: ReportsFilterDto,
  ) {
    return this.reportService.getSalesReport(user.hotelId, filter);
  }
}
