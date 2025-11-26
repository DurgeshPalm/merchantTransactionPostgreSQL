import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { MerchantsService } from './merchants.service';
import { CreateMerchantDto } from './dto/create-merchant.dto';
import { MerchantQueryDto } from './dto/merchant-query.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';

@ApiTags('merchants')
@Controller('merchants')
export class MerchantsController {
  constructor(private service: MerchantsService) {}

  @Post()
  @ApiOperation({ summary: 'Create merchant' })
  @ApiResponse({ status: 201, description: 'Merchant created' })
  async create(@Body() body: CreateMerchantDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'List merchants with pagination' })
  async list(@Query() query: MerchantQueryDto) {
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    return this.service.findAll(page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch merchant by id' })
  async get(@Param('id') id: string) {
    return this.service.findById(id);
  }
}
