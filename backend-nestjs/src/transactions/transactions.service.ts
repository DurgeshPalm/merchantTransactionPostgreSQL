import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTransactionDto) {
    // verify merchant exists
    const merchant = await this.prisma.merchant.findUnique({ where: { id: dto.merchantId } });
    if (!merchant) throw new NotFoundException('Merchant not found');

    // amount validation is handled by DTO but double-check
    if (dto.amount <= 0) throw new BadRequestException('Amount must be greater than zero');

    const created = await this.prisma.transaction.create({
      data: {
        merchantId: dto.merchantId,
        amount: new Prisma.Decimal(dto.amount),
        currency: dto.currency ?? 'INR',
        status: dto.status,
        description: dto.description
      }
    });

    return created;
  }

  async findByMerchant(
    merchantId: string,
    page = 1,
    limit = 10,
    filters: {
      status?: string;
      fromDate?: string;
      toDate?: string;
      minAmount?: number;
      maxAmount?: number;
    } = {}
  ) {
    // ensure merchant exists
    const merchant = await this.prisma.merchant.findUnique({ where: { id: merchantId } });
    if (!merchant) throw new NotFoundException('Merchant not found');

    const take = Math.min(limit, 100);
    const skip = (page - 1) * take;

    const where: any = { merchantId };

    if (filters.status) where.status = filters.status;
    if (filters.fromDate || filters.toDate) where.createdAt = {};
    if (filters.fromDate) where.createdAt.gte = new Date(filters.fromDate);
    if (filters.toDate) where.createdAt.lte = new Date(filters.toDate);
    if (filters.minAmount || filters.maxAmount) where.amount = {};
    if (filters.minAmount) where.amount.gte = filters.minAmount;
    if (filters.maxAmount) where.amount.lte = filters.maxAmount;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.transaction.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.transaction.count({ where })
    ]);

    return { data, meta: { total, page, limit: take } };
  }
}
