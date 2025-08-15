import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
@Entity('maps')
export class GameMap {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Index() @Column() code: string;
  @Column() title: string;
  @Column('jsonb', { default: {} }) bounds: any;
  @Column('jsonb', { default: [] }) layers: any[];
}
export default GameMap;
