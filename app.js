import express from "express";
import controller from "./controllers/tarefaController.js";

const app = express();
app.use(express.json());

const URI = "/api/v1/tarefas";
app.get(URI, controller.listar);
app.get(`${URI}/:id`, controller.buscar);
app.post(URI, controller.criar);
app.put(`${URI}/:id`, controller.substituir);
app.patch(`${URI}/:id`, controller.atualizar);
app.delete(`${URI}/:id`, controller.remover);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API na porta ${PORT}`));
