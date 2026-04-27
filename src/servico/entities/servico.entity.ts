import { IsNotEmpty, IsPositive } from 'class-validator';
import { Categoria } from 'src/categoria/entities/categoria.entity';
import { Agendamento } from 'src/agendamento/entities/agendamento.entity';
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'tb_servico' })
export class Servico {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 255, nullable: false })
  nome: string;

  @IsNotEmpty()
  @Column({ length: 500, nullable: false })
  descricao: string;

  @IsNotEmpty()
  @IsPositive()
  @Column('decimal', { precision: 10, scale: 2 })
  preco: number;

  @IsNotEmpty()
  @IsPositive()
  @Column('int')
  duracao: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.servico, {
    onDelete: 'CASCADE',
  })
  categoria: Categoria;

  @OneToMany(() => Agendamento, (agendamento) => agendamento.servico)
  agendamento: Agendamento[];
}
