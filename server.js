import express from "express";
import { router } from "./src/router/index.js";
import { tratarErros } from "./src/middleware/erros.js";

const app = express();
const porta = process.env.PORT ?? 3000;

app.use(express.json());
app.use(router);
app.use(tratarErros);

app.listen(porta, (erro) => {
    if (erro) throw erro;
    console.log(`Servidor em http://localhost:${porta}`);
});
