import { Module } from '@nestjs/common';
import { CalculadoraService } from './application/service/calculadora.service';
import { CalculadoraController } from './infrastructure/controller/calculadora.controller';
import { OperacaoController } from './infrastructure/controller/operacao.controller';
import { OperacaoService } from './application/service/operacao.service';

@Module({
  imports: [],
  controllers: [CalculadoraController, OperacaoController],
  providers: [CalculadoraService, OperacaoService],
})
export class AppModule {}