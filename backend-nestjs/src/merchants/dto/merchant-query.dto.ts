import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsNumberString, Min } from 'class-validator';

export class MerchantQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumberString()
  page?: string;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @IsNumberString()
  limit?: string;
}
