# Estuda Mais — Etapa 3

Aplicação de tarefas de estudo em React, com API local simulada pelo json-server.

## Funcionalidades
- Página de cadastro de tarefas de estudo.
- Formulário controlado por estado (`useState`) com 4 campos: texto (nome da tarefa), número (tempo estimado em minutos), lista de opções (prioridade) e caixa de marcar (finalizada).
- Validação com mensagem de erro quando falta campo obrigatório ou quando o número é zero ou negativo.
- Listagem carregada da API com `GET` e salvamento persistente com `POST`.
- Exclusão de tarefas com `DELETE` e alteração de conclusão com `PUT`.
- Mensagem de erro quando a API não está disponível para carregar, salvar, alterar ou excluir tarefas.

## Como rodar localmente

Instale as dependências:

```bash
npm install
```

Inicie a API em um terminal:

```bash
npm run api
```

Em outro terminal, inicie o site:

```bash
npm run dev
```

O json-server disponibiliza as tarefas em `http://localhost:3001/tarefas`. Os cadastros, alterações e exclusões ficam salvos em `db.json`.

Se a API estiver desligada, a página Cadastro mostra uma mensagem de erro. Para testar, pare o terminal da API e recarregue a página.

## Antes de entregar
1. Tire os três prints solicitados (lista antes e depois de excluir, tarefa marcada após recarregar e mensagem de erro com a API desligada) ou grave um vídeo de até 2 minutos.
2. Escreva o nome completo de todos os integrantes no comentário da entrega.
