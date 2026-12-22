import { erroHttp } from "../utils/erro.js";

export class ExcursoesService {
    constructor(excursoesRepo, agenciasRepo) {
        this.excursoesRepo = excursoesRepo;
        this.agenciasRepo = agenciasRepo;
    }

    async listar() {
        return this.excursoesRepo.listar();
    }

    async criar({ destino, data, vagas, agenciaId }) {
        const agencia = await this.agenciasRepo.buscarPorId(agenciaId);
        if (!agencia) throw new erroHttp(404, "Agência não encontrada");

        return this.excursoesRepo.criar({ destino, data, vagas, agenciaId });
    }
}
