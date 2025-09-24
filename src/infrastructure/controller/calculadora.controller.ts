import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { SomarRequest } from "src/application/dtos/request/SomarRequest";
import { SomarResponse } from "src/application/dtos/response/SomarResponse";
import { CalculadoraService } from "src/application/service/calculadora.service";

@Controller()
export class CalculadoraController {
  constructor(private readonly service: CalculadoraService) {}

  @GrpcMethod('CalculadoraMethod', 'Somar')
  findOne(request: SomarRequest): SomarResponse {
    return this.service.somar(request);
  }
}