import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMerchantDto } from './dto/create-merchant.dto';

@Injectable()
export class MerchantsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMerchantDto) {
    const exists = await this.prisma.merchant.findUnique({ where: { email: dto.email } });
    if (exists) {
      throw new BadRequestException('A merchant with this email already exists.');
    }

    return this.prisma.merchant.create({ data: dto });
  }

  async findAll(page = 1, limit = 10) {
    const take = Math.min(limit, 100);
    const skip = (page - 1) * take;

    // Fetch merchants
    const [merchants, total] = await this.prisma.$transaction([
      this.prisma.merchant.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.merchant.count(),
    ]);

    // Fetch totals per merchant using groupBy
    const merchantIds = merchants.map(m => m.id);

    const sums = merchantIds.length
      ? await this.prisma.transaction.groupBy({
          by: ['merchantId'],
          _sum: { amount: true },
          where: { merchantId: { in: merchantIds } },
        })
      : [];

    // Convert to easy lookup map
    const sumMap = new Map(
      sums.map(s => [s.merchantId, Number(s._sum.amount ?? 0)])
    );

    // Merge totalTransactionAmount into merchant list
    const results = merchants.map(m => ({
      ...m,
      totalTransactionAmount: sumMap.get(m.id) ?? 0,
    }));

    return {
      data: results,
      meta: {
        total,
        page,
        limit: take,
      },
    };
  }

  async findById(id: string) {
    return this.prisma.merchant.findUnique({ where: { id } });
  }
}
