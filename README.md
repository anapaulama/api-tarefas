# API de tarefas

API REST de exemplo da aula "Criação e publicação de APIs" (Desenvolvimento Web III).
Node.js com Express, organizada em camadas: rotas (app.js), controller, service e model.
Os dados ficam em memória: ao reiniciar a API, voltam só as tarefas iniciais.

## Rodar no computador

    npm install
    npm start

A API fica em http://localhost:3000/api/v1/tarefas (dá para abrir o GET no navegador).

## Rotas

| Método | URI | Ação | Sucesso | Erros |
|---|---|---|---|---|
| GET | /api/v1/tarefas | Lista as tarefas | 200 | |
| GET | /api/v1/tarefas/:id | Busca uma tarefa | 200 | 404 |
| POST | /api/v1/tarefas | Cria uma tarefa (corpo: titulo) | 201 | 400 |
| PUT | /api/v1/tarefas/:id | Substitui a tarefa (corpo: titulo e concluida) | 200 | 400, 404 |
| PATCH | /api/v1/tarefas/:id | Altera só os campos enviados | 200 | 404 |
| DELETE | /api/v1/tarefas/:id | Remove a tarefa | 204 | 404 |

## Publicar no Render

1. Envie o projeto para um repositório no GitHub (o .gitignore já deixa node_modules de fora).
2. No Render: New > Web Service e conecte o repositório.
3. Runtime: Node. Build Command: npm install. Start Command: npm start. Instance Type: Free.
4. Depois do deploy, a API fica em https://<nome-do-servico>.onrender.com/api/v1/tarefas.

No plano gratuito, o serviço "dorme" depois de 15 minutos sem acesso e pode ser reiniciado
pelo Render: como os dados estão em memória, as tarefas criadas se perdem.
