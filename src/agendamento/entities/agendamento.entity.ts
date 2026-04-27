import { IsNotEmpty } from 'class-validator';
import { Servico } from 'src/servico/entities/servico.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum StatusAgendamento {
  PENDENTE = 'PENDENTE',
  CONFIRMADO = 'CONFIRMADO',
  CANCELADO = 'CANCELADO',
  CONCLUIDO = 'CONCLUIDO',
}

@Entity({ name: 'tb_agendamento' })
export class Agendamento {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 255, nullable: false })
  nomeCliente: string;

  @IsNotEmpty()
  @Column({ length: 20, nullable: false })
  telefoneCliente: string;

  @IsNotEmpty()
  @Column({ type: 'datetime', nullable: false })
  dataHora: Date;

  @Column({
    type: 'enum',
    enum: StatusAgendamento,
    default: StatusAgendamento.PENDENTE,
  })
  status: StatusAgendamento;

  @ManyToOne(() => Servico, (servico) => servico.agendamento, {
    onDelete: 'CASCADE',
  })
  servico: Servico;
}
