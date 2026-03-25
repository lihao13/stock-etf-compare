import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ETF {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  symbol: string;

  @Column()
  name: string;

  @Column()
  issuer: string;

  @Column()
  expenseRatio: number;

  @Column('decimal', { nullable: true })
  nav: number;

  @Column('decimal', { nullable: true })
  aum: number;

  @Column({ nullable: true })
  inceptionDate: string;

  @Column('decimal', { nullable: true })
  ytdReturn: number;

  @Column('decimal', { nullable: true })
  oneYearReturn: number;

  @Column('decimal', { nullable: true })
  threeYearReturn: number;

  @Column('decimal', { nullable: true })
  fiveYearReturn: number;

  @Column()
  category: string;

  @Column({ default: true })
  isActive: boolean;
}
