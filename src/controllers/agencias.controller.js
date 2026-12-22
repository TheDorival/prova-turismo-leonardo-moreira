export class AgenciasController {
    constructor(agenciasService) {
        this.agenciasService = agenciasService;
    }

    listar = async (req, res) => {
        res.json(await this.agenciasService.listar());
    };

    criar = async (req, res) => {
        res.status(201).json(await this.agenciasService.criar(req.body));
    };
}
