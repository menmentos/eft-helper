import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
@Entity('prices')
export class Price {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Index() @Column() itemName: string;
  @Column('int') fleaPrice: number;
  @Column('int') traderPrice: number;
  @Index() @Column() ts: Date;
}
export default Price;
