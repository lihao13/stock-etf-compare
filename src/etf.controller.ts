import { Controller, Get, Post, Body, Delete, Param, Query } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ETF } from './etf.entity';
import { Holding } from './holding.entity';
import { EtfService } from './etf.service';

@Controller('api/etf')
export class EtfController {
  constructor(
    private etfService: EtfService,
    @InjectRepository(ETF)
    private etfRepository: Repository<ETF>,
    @InjectRepository(Holding)
    private holdingRepository: Repository<Holding>,
  ) {}

  @Get('list')
  list() {
    return this.etfRepository.find({
      where: { isActive: true },
      order: { symbol: 'ASC' },
    });
  }

  @Get('search')
  search(@Query('q') q: string) {
    if (!q) return [];
    return this.etfRepository
      .createQueryBuilder('etf')
      .where('etf.symbol LIKE :query OR etf.name LIKE :query', {
        query: `%${q}%`,
      })
      .take(20)
      .getMany();
  }

  @Get('holdings')
  getHoldings() {
    return this.etfService.getHoldingsWithCurrentValue();
  }

  @Post('holding/add')
  addHolding(@Body() body: { symbol: string; shares: number; cost: number }) {
    return this.etfService.addHolding(body.symbol, body.shares, body.cost);
  }

  @Delete('holding/:id')
  removeHolding(@Param('id') id: string) {
    return this.etfService.removeHolding(+id);
  }

  @Get('comparison')
  getComparison() {
    return this.etfService.getComparisonData();
  }
}
