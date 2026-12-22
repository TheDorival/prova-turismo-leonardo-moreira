import { prisma } from "../config/prisma.js";

export class ExcursoesRepository {
    constructor(ExcursoesRepo) {
        this.ExcursoesRepo = ExcursoesRepo;
    }

    async listar() {
        return prisma.excursao.findMany({ include: { agencia: true } });
    }

    async buscarPorId(id) {
        return prisma.excursao.findUnique({ where: { id } });
    }

    async criar(dados) {
        return prisma.excursao.create({ data: dados });
    }
}
