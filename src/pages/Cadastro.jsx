
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3001/tarefas';
const mensagemErroApi =
  'Não foi possível concluir a operação com a API. Verifique se o json-server está ligado com npm run api.';

const prioridadeClasse = {
  Alta: 'alta',
  Média: 'media',
  Baixa: 'baixa',
};

export default function Cadastro() {
  const [titulo, setTitulo] = useState('');
  const [tempo, setTempo] = useState('');
  const [prioridade, setPrioridade] = useState('');
  const [finalizada, setFinalizada] = useState(false);

  const [erro, setErro] = useState('');
  const [erroApi, setErroApi] = useState('');
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [alterandoTarefa, setAlterandoTarefa] = useState(false);

  useEffect(() => {
    let componenteAtivo = true;

    async function carregarTarefas() {
      try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) {
          throw new Error('Falha ao carregar tarefas');
        }

        const dados = await resposta.json();
        if (componenteAtivo) {
          setTarefas(dados);
          setErroApi('');
        }
      } catch {
        if (componenteAtivo) {
          setErroApi(mensagemErroApi);
        }
      } finally {
        if (componenteAtivo) {
          setCarregando(false);
        }
      }
    }

    carregarTarefas();
    return () => {
      componenteAtivo = false;
    };
  }, []);

  async function handleToggleTarefa(tarefa) {
    const tarefaAtualizada = {
      ...tarefa,
      finalizada: !tarefa.finalizada,
    };

    setErroApi('');
    setAlterandoTarefa(true);

    try {
      const resposta = await fetch(`${API_URL}/${tarefa.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tarefaAtualizada),
      });

      if (!resposta.ok) {
        throw new Error('Falha ao atualizar tarefa');
      }

      const tarefaSalva = await resposta.json();
      setTarefas((listaAnterior) =>
        listaAnterior.map((item) =>
          item.id === tarefaSalva.id ? tarefaSalva : item
        )
      );
    } catch {
      setErroApi(mensagemErroApi);
    } finally {
      setAlterandoTarefa(false);
    }
  }

  async function handleExcluirTarefa(tarefa) {
    setErroApi('');
    setAlterandoTarefa(true);

    try {
      const resposta = await fetch(`${API_URL}/${tarefa.id}`, {
        method: 'DELETE',
      });

      if (!resposta.ok) {
        throw new Error('Falha ao excluir tarefa');
      }

      setTarefas((listaAnterior) =>
        listaAnterior.filter((item) => item.id !== tarefa.id)
      );
    } catch {
      setErroApi(mensagemErroApi);
    } finally {
      setAlterandoTarefa(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!titulo.trim() || tempo === '' || !prioridade) {
      setErro('Preencha todos os campos obrigatórios antes de salvar.');
      return;
    }

    const tempoNumero = Number(tempo);
    if (Number.isNaN(tempoNumero) || tempoNumero <= 0) {
      setErro('O tempo estimado deve ser maior que zero.');
      return;
    }

    const novaTarefa = {
      titulo: titulo.trim(),
      tempo: tempoNumero,
      prioridade,
      finalizada,
    };

    setErro('');
    setErroApi('');
    setSalvando(true);

    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaTarefa),
      });

      if (!resposta.ok) {
        throw new Error('Falha ao salvar tarefa');
      }

      const tarefaSalva = await resposta.json();
      setTarefas((listaAnterior) => [...listaAnterior, tarefaSalva]);
      setTitulo('');
      setTempo('');
      setPrioridade('');
      setFinalizada(false);
    } catch {
      setErroApi(mensagemErroApi);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <section className="page">
      <h1>Estuda Mais</h1>

      <form onSubmit={handleSubmit} noValidate className="card form">
        <div className="field">
          <label htmlFor="titulo">Nome da tarefa *</label>
          <input
            id="titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Revisar hooks do React"
          />
        </div>

        <div className="field">
          <label htmlFor="tempo">Tempo estimado (minutos) *</label>
          <input
            id="tempo"
            type="number"
            value={tempo}
            onChange={(e) => setTempo(e.target.value)}
            placeholder="Ex: 45"
          />
        </div>

        <div className="field">
          <label htmlFor="prioridade">Prioridade *</label>
          <select
            id="prioridade"
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value)}
          >
            <option value="">Selecione a prioridade</option>
            <option value="Alta">Alta</option>
            <option value="Média">Média</option>
            <option value="Baixa">Baixa</option>
          </select>
        </div>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={finalizada}
            onChange={(e) => setFinalizada(e.target.checked)}
          />
          <span>Tarefa já finalizada</span>
        </label>

        {erro && (
          <div role="alert" className="error-box">
            {erro}
          </div>
        )}

        <button type="submit" className="btn-primary" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Salvar Tarefa'}
        </button>
      </form>

      <div className="list-section">
        <h2>Tarefas Cadastradas ({tarefas.length})</h2>

        {erroApi && (
          <div role="alert" className="error-box">
            {erroApi}
          </div>
        )}

        {carregando ? (
          <p className="muted">Carregando tarefas...</p>
        ) : tarefas.length === 0 && !erroApi ? (
          <p className="muted">Nenhuma tarefa cadastrada ainda.</p>
        ) : tarefas.length > 0 ? (
          <ul className="task-list">
            {tarefas.map((tarefa) => (
              <li key={tarefa.id} className="card task-item">
                <div>
                  <strong className={tarefa.finalizada ? 'done' : ''}>
                    {tarefa.titulo}
                  </strong>
                  <p className="muted task-meta">
                    Tempo estimado: {tarefa.tempo} min • Prioridade:{' '}
                    <span className={`badge ${prioridadeClasse[tarefa.prioridade]}`}>
                      {tarefa.prioridade}
                    </span>
                  </p>
                </div>
                <div className="task-actions">
                  <label className="task-toggle">
                    <input type="checkbox" checked={tarefa.finalizada} readOnly />
                    <span>{tarefa.finalizada ? 'Concluída' : 'Pendente'}</span>
                  </label>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => handleToggleTarefa(tarefa)}
                    disabled={alterandoTarefa}
                  >
                    {tarefa.finalizada ? 'Reabrir' : 'Marcar como concluída'}
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => handleExcluirTarefa(tarefa)}
                    disabled={alterandoTarefa}
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
