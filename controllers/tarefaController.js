// Controller: recebe a requisição e devolve a resposta
import service from "../services/tarefaService.js";

const naoEncontrada = { erro: "Tarefa não encontrada" };

function listar(req, res) {
  res.json(service.listar());
}

function buscar(req, res) {
  const tarefa = service.buscar(Number(req.params.id));
  if (!tarefa) return res.status(404).json(naoEncontrada);
  res.json(tarefa);
}

function criar(req, res) {
  const { titulo } = req.body ?? {};
  if (!titulo)
    return res.status(400)
      .json({ erro: "Título obrigatório" });
  res.status(201).json(service.criar(titulo));
}

// PUT: substitui a tarefa inteira (título e concluída)
function substituir(req, res) {
  const { titulo, concluida } = req.body ?? {};
  if (!titulo || typeof concluida !== "boolean")
    return res.status(400).json({ erro: "Envie título e concluída" });
  const tarefa = service.atualizar(Number(req.params.id), { titulo, concluida });
  if (!tarefa) return res.status(404).json(naoEncontrada);
  res.json(tarefa);
}

// PATCH: altera só os campos enviados
function atualizar(req, res) {
  const { titulo, concluida } = req.body ?? {};
  const tarefa = service.atualizar(Number(req.params.id), { titulo, concluida });
  if (!tarefa) return res.status(404).json(naoEncontrada);
  res.json(tarefa);
}

function remover(req, res) {
  if (!service.remover(Number(req.params.id)))
    return res.status(404).json(naoEncontrada);
  res.status(204).end();
}

export default { listar, buscar, criar, substituir, atualizar, remover };
