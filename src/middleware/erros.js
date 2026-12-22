export function tratarErros(erro, req, res, next) {
    const status = erro.status ?? 500;
    if (status === 500) console.error(erro);

    res.status(status).json({ erro: status === 500 ? "Erro interno" : erro.message });
}
