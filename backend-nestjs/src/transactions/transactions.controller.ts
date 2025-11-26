import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionQueryDto } from './dto/transaction-query.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private service: TransactionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create transaction' })
  async create(@Body() body: CreateTransactionDto) {
    return this.service.create(body);
  }

  @Get('merchant/:merchantId')
  @ApiOperation({ summary: 'Get transactions for merchant (filter + pagination)' })
  async getByMerchant(@Param('merchantId') merchantId: string, @Query() query: TransactionQueryDto) {
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    const filters: any = {};
    if (query.status) filters.status = query.status;
    if (query.fromDate) filters.fromDate = query.fromDate;
    if (query.toDate) filters.toDate = query.toDate;
    if (query.minAmount) filters.minAmount = Number(query.minAmount);
    if (query.maxAmount) filters.maxAmount = Number(query.maxAmount);
    return this.service.findByMerchant(merchantId, page, limit, filters);
  }
}
