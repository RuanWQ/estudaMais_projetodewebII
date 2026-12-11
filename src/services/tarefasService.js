const API_URL = 'http://localhost:3001/tarefas';

async function verificarResposta(resposta) {
  if (!resposta.ok) throw new Error('Falha ao comunicar com a API de tarefas.');
  return resposta;
}

export async function listar() {
  return verificarResposta(await fetch(API_URL)).then((r) => r.json());
}

export async function criar(tarefa) {
  return verificarResposta(await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tarefa),
  })).then((r) => r.json());
}

export async function atualizar(tarefa) {
  return verificarResposta(await fetch(`${API_URL}/${tarefa.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tarefa),
  })).then((r) => r.json());
}

export async function excluir(id) {
  await verificarResposta(await fetch(`${API_URL}/${id}`, { method: 'DELETE' }));
}

const tarefasService = { listar, criar, atualizar, excluir };
export default tarefasService;
