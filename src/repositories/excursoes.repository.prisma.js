import { prisma } from "../config/prisma.js";

export class ExcursoesRepository {
    constructor(locaisRepo) {
        this.locaisRepo = locaisRepo;
    }

    async listar() {
        return prisma.local.findMany({ include: { agencia: true } });
    }

    async buscarPorId() {
        return prisma.local.findUnique({ where: { id } });
    }

    async criar(dados) {
        return prisma.local.create({ dados: dados });
    }
}
