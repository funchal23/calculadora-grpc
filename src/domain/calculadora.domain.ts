import { Logger } from "@nestjs/common";

export class CalculadoraDomain {
    total: number;

    constructor() {
        Logger.log('Calculadora criada')
    }

    public somar(values: number[]){
        let soma = 0;
        for (const val of values) {
          soma += val;
        }
        this.total = soma;
    }
}