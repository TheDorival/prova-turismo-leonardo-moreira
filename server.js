import express from "express";
import { router } from "./src/router/index.js";
import { tratarErros } from "./src/middleware/erros.js";
import { fileURLToPath } from "node:url";
import expressLayouts from "express-ejs-layouts";

const app = express();
const porta = process.env.PORT ?? 3000;

app.set("view engine", "ejs");
app.set("views", fileURLToPath(new URL("./src/views", import.meta.url)));
app.set("layout", "layout");

app.use(expressLayouts);
app.use(express.json());

app.use(router);
app.use(tratarErros);

app.listen(porta, (erro) => {
    if (erro) throw erro;
    console.log(`Servidor em http://localhost:${porta}`);
});
