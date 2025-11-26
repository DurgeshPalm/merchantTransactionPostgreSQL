import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsNumberString, IsIn, IsDateString } from 'class-validator';

export class TransactionQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumberString()
  page?: string;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @IsNumberString()
  limit?: string;

  @ApiPropertyOptional({ enum: ['SUCCESS','FAILED','PENDING'] })
  @IsOptional()
  @IsIn(['SUCCESS','FAILED','PENDING'])
  status?: string;

  @ApiPropertyOptional({ example: '2024-01-01' })
  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @ApiPropertyOptional({ example: '2024-12-31' })
  @IsOptional()
  @IsDateString()
  toDate?: string;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumberString()
  minAmount?: string;

  @ApiPropertyOptional({ example: 10000 })
  @IsOptional()
  @IsNumberString()
  maxAmount?: string;
}
