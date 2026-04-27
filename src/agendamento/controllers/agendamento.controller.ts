import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { AgendamentoService } from '../services/agendamento.service';
import { Agendamento } from '../entities/agendamento.entity';

@Controller('/agendamentos')
export class AgendamentoController {
  constructor(private readonly agendamentoService: AgendamentoService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Agendamento[]> {
    return this.agendamentoService.findAll();
  }

  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Agendamento> {
    return this.agendamentoService.findById(id);
  }

  @Get('/cliente/:nomeCliente')
  @HttpCode(HttpStatus.OK)
  findAllByNomeCliente(
    @Param('nomeCliente') nomeCliente: string,
  ): Promise<Agendamento[]> {
    return this.agendamentoService.findAllByNomeCliente(nomeCliente);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() agendamento: Agendamento): Promise<Agendamento> {
    return this.agendamentoService.create(agendamento);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() agendamento: Agendamento): Promise<Agendamento> {
    return this.agendamentoService.update(agendamento);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.agendamentoService.delete(id);
  }
}
