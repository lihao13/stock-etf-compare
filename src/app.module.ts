import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ETF } from './etf.entity';
import { Holding } from './holding.entity';
import { EtfController } from './etf.controller';
import { EtfService } from './etf.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'etf-compare.db',
      entities: [ETF, Holding],
      synchronize: true,
      logging: false,
    }),
    TypeOrmModule.forFeature([ETF, Holding]),
  ],
  controllers: [AppController, EtfController],
  providers: [AppService, EtfService],
})
export class AppModule {}
