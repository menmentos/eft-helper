import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
@Entity('items')
export class Item {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Index() @Column() name: string;
  @Column({ nullable: true }) shortName: string;
  @Column('jsonb', { default: {} }) props: any;
  @Column({ default: 1 }) slots: number;
  @Column('int', { default: 0 }) fleaPrice: number;
  @Column('int', { default: 0 }) traderPrice: number;
  @Column('float', { default: 0 }) valueScore: number;
}
export default Item;
