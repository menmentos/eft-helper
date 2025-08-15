import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
@Entity('quests')
export class Quest {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Index() @Column() title: string;
  @Column() giver: string;
  @Column('text') objective: string;
  @Column('jsonb', { default: [] }) steps: any[];
}
export default Quest;
