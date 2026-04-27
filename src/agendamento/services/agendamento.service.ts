import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Agendamento } from '../entities/agendamento.entity';
import { DeleteResult, ILike, Repository } from 'typeorm';

@Injectable()
export class AgendamentoService {
  constructor(
    @InjectRepository(Agendamento)
    private agendamentoRepository: Repository<Agendamento>,
  ) {}

  async findAll(): Promise<Agendamento[]> {
    return await this.agendamentoRepository.find({
      relations: { servico: true },
    });
  }

  async findById(id: number): Promise<Agendamento> {
    const agendamento = await this.agendamentoRepository.findOne({
      where: { id },
      relations: { servico: true },
    });
    if (!agendamento)
      throw new HttpException(
        'Agendamento não encontrado!',
        HttpStatus.NOT_FOUND,
      );
    return agendamento;
  }

  async findAllByNomeCliente(nomeCliente: string): Promise<Agendamento[]> {
    return await this.agendamentoRepository.find({
      where: { nomeCliente: ILike(`%${nomeCliente}%`) },
      relations: { servico: true },
    });
  }

  async create(agendamento: Agendamento): Promise<Agendamento> {
    return await this.agendamentoRepository.save(agendamento);
  }

  async update(agendamento: Agendamento): Promise<Agendamento> {
    await this.findById(agendamento.id);
    return await this.agendamentoRepository.save(agendamento);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);
    return await this.agendamentoRepository.delete(id);
  }
}
