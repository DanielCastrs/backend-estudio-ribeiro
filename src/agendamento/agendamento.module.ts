import { Module } from '@nestjs/common';
import { Agendamento } from './entities/agendamento.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgendamentoService } from './services/agendamento.service';
import { AgendamentoController } from './controllers/agendamento.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Agendamento])],
  providers: [AgendamentoService],
  controllers: [AgendamentoController],
  exports: [AgendamentoService],
})
export class AgendamentoModule {}
