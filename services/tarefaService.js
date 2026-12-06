// Service: executa a lógica da aplicação
import Tarefa from "../models/tarefa.js"
// const Tarefa = require("../models/tarefa");

// dados em memória: somem quando a API reinicia
const tarefas = [new Tarefa(1, "Estudar REST")];
let proximoId = 2;

function listar() {
  return tarefas;
}

function buscar(id) {
  return tarefas.find((t) => t.id === id);
}

function criar(titulo) {
  const tarefa = new Tarefa(proximoId++, titulo);
  tarefas.push(tarefa);
  return tarefa;
}

function atualizar(id, { titulo, concluida }) {
  const tarefa = buscar(id);
  if (!tarefa) return null;
  if (titulo !== undefined) tarefa.titulo = titulo;
  if (concluida !== undefined) tarefa.concluida = concluida;
  return tarefa;
}

function remover(id) {
  const i = tarefas.findIndex((t) => t.id === id);
  if (i === -1) return false;
  tarefas.splice(i, 1);
  return true;
}

export default { listar, buscar, criar, atualizar, remover };
