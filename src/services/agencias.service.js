export class AgenciasService {
    constructor(agenciasRepo) {
        this.agenciasRepo = agenciasRepo;
    }

    async listar() {
        return this.agenciasRepo.listar();
    }

    async criar({ nome, cidade }) {
        return this.agenciasRepo.criar({ nome, cidade });
    }
}
