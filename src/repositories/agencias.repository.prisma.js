import { prisma } from "../config/prisma.js";

export class AgenciasRepository {
    constructor(agenciasRepo) {
        this.agenciasRepo = agenciasRepo;
    }

    async listar() {
        return prisma.agencia.findMany();
    }

    async buscarPorId(id) {
        return prisma.agencia.findUnique({ where: { id } });
    }

    async criar(dados) {
        return prisma.agencia.create({ data: dados });
    }
}
