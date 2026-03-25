import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ETF } from './etf.entity';
import { Holding } from './holding.entity';

@Injectable()
export class EtfService {
  constructor(
    @InjectRepository(ETF)
    private etfRepository: Repository<ETF>,
    @InjectRepository(Holding)
    private holdingRepository: Repository<Holding>,
  ) {}

  async getHoldingsWithCurrentValue() {
    const holdings = await this.holdingRepository.find({
      order: { addDate: 'DESC' },
    });

    const result = await Promise.all(
      holdings.map(async holding => {
        const etf = await this.etfRepository.findOne({
          where: { symbol: holding.etfSymbol },
        });
        return {
          ...holding,
          etf,
          currentValue: etf?.nav ? holding.shares * etf.nav : 0,
          pnl: etf?.nav ? holding.shares * etf.nav - holding.shares * holding.costBasis : 0,
          pnlPercent: etf?.nav && holding.costBasis > 0
            ? ((holding.shares * etf.nav - holding.shares * holding.costBasis) / (holding.shares * holding.costBasis)) * 100
            : 0,
        };
      }),
    );

    return result;
  }

  async addHolding(symbol: string, shares: number, cost: number) {
    const holding = new Holding();
    holding.etfSymbol = symbol;
    holding.shares = shares;
    holding.costBasis = cost;
    holding.addDate = Date.now();
    await this.holdingRepository.save(holding);
    return this.getHoldingsWithCurrentValue();
  }

  async removeHolding(id: number) {
    await this.holdingRepository.delete(id);
    return { success: true };
  }

  async getComparisonData() {
    const etfs = await this.etfRepository.find({
      where: { isActive: true },
      order: { category: 'ASC', symbol: 'ASC' },
    });

    // Group by category
    const grouped = etfs.reduce((acc, etf) => {
      const cat = etf.category || 'Other';
      if (!acc[cat]) {
        acc[cat] = [];
      }
      acc[cat].push(etf);
      return acc;
    }, {} as Record<string, ETF[]>);

    const holdings = await this.getHoldingsWithCurrentValue();

    // Calculate summary statistics
    let totalCost = 0;
    let totalValue = 0;
    let totalPnL = 0;

    holdings.forEach(h => {
      totalCost += h.shares * h.costBasis;
      totalValue += h.currentValue;
      totalPnL += h.pnl;
    });

    return {
      grouped,
      holdings,
      summary: {
        totalCost,
        totalValue,
        totalPnL,
        totalPnLPercent: totalCost > 0 ? (totalPnL / totalCost) * 100 : 0,
      },
    };
  }
}
