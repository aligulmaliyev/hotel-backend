import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsDateString } from 'class-validator';

export class ReportsFilterDto {
  @ApiPropertyOptional({ description: 'Start date in ISO format', type: String })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({ description: 'End date in ISO format', type: String })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ description: 'Period for aggregation', enum: ['daily', 'weekly', 'monthly'] })
  @IsOptional()
  @IsEnum(['daily', 'weekly', 'monthly'])
  period?: 'daily' | 'weekly' | 'monthly';

  @ApiPropertyOptional({ description: 'Filter by payment type', enum: ['cash', 'online'] })
  @IsOptional()
  @IsEnum(['cash', 'online'])
  paymentType?: 'cash' | 'online';
}


