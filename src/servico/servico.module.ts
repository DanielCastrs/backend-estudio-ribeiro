import { Module } from '@nestjs/common';
import { Servico } from './entities/servico.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServicoService } from './services/servico.service';
import { ServicoController } from './controllers/servico.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Servico])],
  providers: [ServicoService],
  controllers: [ServicoController],
  exports: [ServicoService],
})
export class ServicoModule {}
