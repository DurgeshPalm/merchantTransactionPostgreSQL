import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MerchantsModule } from './merchants/merchants.module';
import { TransactionsModule } from './transactions/transactions.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [MerchantsModule, TransactionsModule],
  controllers: [AppController],
  providers: [PrismaService,AppService],
})
export class AppModule {}
