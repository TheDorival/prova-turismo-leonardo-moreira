import { prisma } from "../config/prisma.js";

export class AgenciasRepository {
    constructor(locaisRepo) {
        this.locaisRepo = locaisRepo;
    }

    async listar() {
        return prisma.local.findMany();
    }

    async buscarPorId() {
        return prisma.local.findUnique({ where: { id } });
    }

    async criar(dados) {
        return prisma.local.create({ dados: dados });
    }
}
