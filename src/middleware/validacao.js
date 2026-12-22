const textoValido = (valor) => typeof valor === "string" && valor.trim() !== "";

const dataValida = (valor) => {
    if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
    const data = new Date(`${valor}T00:00:00Z`);
    return !Number.isNaN(data.getTime()) && data.toISOString().startsWith(valor);
};

const inteiroPositivo = (valor) => Number.isInteger(valor) && valor > 0;

export function validarAgencia(req, res, next) {
    const { nome, cidade } = req.body ?? {};
    const erros = [];

    if (!textoValido(nome)) erros.push("nome é obrigatório");
    if (!textoValido(cidade)) erros.push("cidade é obrigatória");

    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

export function validarExcursao(req, res, next) {
    const { destino, data, vagas, agenciaId } = req.body ?? {};
    const erros = [];

    if (!textoValido(destino)) erros.push("destino é obrigatório");
    if (!dataValida(data)) erros.push("data deve estar no formato AAAA-MM-DD");
    if (!inteiroPositivo(vagas)) erros.push("vagas deve ser um inteiro maior que zero");
    if (!inteiroPositivo(agenciaId)) erros.push("agenciaId é obrigatório");

    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}
