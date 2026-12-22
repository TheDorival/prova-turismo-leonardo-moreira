export class ExcursoesController {
    constructor(excursoesService) {
        this.excursoesService = excursoesService;
    }

    listar = async (req, res) => {
        res.json(await this.excursoesService.listar());
    };

    criar = async (req, res) => {
        res.status(201).json(await this.excursoesService.criar(req.body));
    };
}
