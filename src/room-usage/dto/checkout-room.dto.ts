import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, Min } from 'class-validator';
import { PaymentType } from 'src/common/enums/payment-type.enum';

export class CheckoutRoomDto {
  @IsEnum(PaymentType)
  paymentType: PaymentType;


  @ApiProperty({ required: false, example: 5 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  additionalDiscount?: number;
}
