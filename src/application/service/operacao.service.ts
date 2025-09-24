import { Injectable } from "@nestjs/common";
import { CadastrarRequest } from "../dtos/request/CadastrarRequest";
import { CadastrarResponse } from "../dtos/response/CadastrarResponse";


@Injectable()
export class OperacaoService {

    cadastrar(request: CadastrarRequest): CadastrarResponse{

        return {
            id: request.id,
            active: request.active,
            operacao: request.operacao
        }

    }

}