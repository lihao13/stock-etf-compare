import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Holding {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  etfSymbol: string;

  @Column('decimal')
  shares: number;

  @Column('decimal')
  costBasis: number;

  @Column('decimal', { nullable: true })
  currentValue: number;

  @Column('decimal', { nullable: true })
  pnl: number;

  @Column('decimal', { nullable: true })
  pnlPercent: number;

  @Column()
  addDate: number;
}
