import { Injectable, Logger } from "@nestjs/common";
import { CalculadoraDomain } from "src/domain/calculadora.domain";
import { SomarRequest } from "../dtos/request/SomarRequest";
import { SomarResponse } from "../dtos/response/SomarResponse";

@Injectable()
export class CalculadoraService {

    somar(request: SomarRequest): SomarResponse {
        const calculadora = new CalculadoraDomain();
        calculadora.somar(request.values);
        return {total: calculadora.total};
    }
} 