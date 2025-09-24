import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { CadastrarRequest } from "src/application/dtos/request/CadastrarRequest";
import { CadastrarResponse } from "src/application/dtos/response/CadastrarResponse";
import { OperacaoService } from "src/application/service/operacao.service";

@Controller()
export class OperacaoController {

    constructor(private readonly service : OperacaoService){}

    @GrpcMethod('OperacaoMethod', 'Cadastrar')
    create(request: CadastrarRequest): CadastrarResponse {
        return this.service.cadastrar(request);
    }

}