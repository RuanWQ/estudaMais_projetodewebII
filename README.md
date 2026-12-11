# Estuda Mais

Aplicativo web para organizar tarefas de estudo. Cada tarefa tem título, tempo estimado, prioridade e estado de conclusão. É possível listar, cadastrar, marcar como concluída, reabrir e excluir tarefas.

## Integrantes

- Ruan da Silva Almeida
- Pedro Henrique Cruz
- João Paulo Carvalho

## Como executar

Requer Node.js e npm. Instale as dependências:

```bash
npm install
```

Inicie o json-server em um terminal:

```bash
npm run api
```

Inicie o Vite em outro terminal:

```bash
npm run dev
```

Abra o endereço local informado pelo Vite. A API fica em `http://localhost:3001/tarefas` e persiste os dados em `db.json`, na raiz do projeto.

## Build e instalação

Gere e sirva a versão de produção:

```bash
npm run build
npm run preview
```

O build cria `dist/manifest.webmanifest`, `dist/icone.svg` e `dist/sw.js`. Abra a versão de produção em um navegador compatível usando localhost ou HTTPS para instalar o Estuda Mais como aplicativo.
