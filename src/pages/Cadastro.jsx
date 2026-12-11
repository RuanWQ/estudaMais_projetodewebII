import { useEffect, useState } from 'react';

const mensagemErroApi = 'Não foi possível concluir a operação. Verifique se o json-server está ligado com npm run api.';
const prioridadeClasse = { Alta: 'alta', Média: 'media', Baixa: 'baixa' };

export default function Cadastro({ servico }) {
  const [titulo, setTitulo] = useState('');
  const [tempo, setTempo] = useState('');
  const [prioridade, setPrioridade] = useState('');
  const [finalizada, setFinalizada] = useState(false);
  const [erro, setErro] = useState('');
  const [erroApi, setErroApi] = useState('');
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [alterandoId, setAlterandoId] = useState(null);

  useEffect(() => {
    let componenteAtivo = true;
    servico.listar()
      .then((dados) => { if (componenteAtivo) setTarefas(dados); })
      .catch(() => { if (componenteAtivo) setErroApi(mensagemErroApi); })
      .finally(() => { if (componenteAtivo) setCarregando(false); });
    return () => { componenteAtivo = false; };
  }, [servico]);

  async function handleToggleTarefa(tarefa) {
    setErroApi('');
    setAlterandoId(tarefa.id);
    try {
      const salva = await servico.atualizar({ ...tarefa, finalizada: !tarefa.finalizada });
      setTarefas((lista) => lista.map((item) => item.id === salva.id ? salva : item));
    } catch { setErroApi(mensagemErroApi); }
    finally { setAlterandoId(null); }
  }

  async function handleExcluirTarefa(tarefa) {
    setErroApi('');
    setAlterandoId(tarefa.id);
    try {
      await servico.excluir(tarefa.id);
      setTarefas((lista) => lista.filter((item) => item.id !== tarefa.id));
    } catch { setErroApi(mensagemErroApi); }
    finally { setAlterandoId(null); }
  }

  async function handleSubmit(evento) {
    evento.preventDefault();
    if (!titulo.trim() || tempo === '' || !prioridade) {
      setErro('Preencha todos os campos obrigatórios antes de salvar.');
      return;
    }
    const tempoNumero = Number(tempo);
    if (!Number.isFinite(tempoNumero) || tempoNumero <= 0) {
      setErro('O tempo estimado deve ser maior que zero.');
      return;
    }

    setErro('');
    setErroApi('');
    setSalvando(true);
    try {
      const salva = await servico.criar({ titulo: titulo.trim(), tempo: tempoNumero, prioridade, finalizada });
      setTarefas((lista) => [...lista, salva]);
      setTitulo('');
      setTempo('');
      setPrioridade('');
      setFinalizada(false);
    } catch { setErroApi(mensagemErroApi); }
    finally { setSalvando(false); }
  }

  return (
    <section className="page">
      <h1>Cadastro de tarefas</h1>
      <form onSubmit={handleSubmit} noValidate className="card form">
        <div className="field"><label htmlFor="titulo">Nome da tarefa *</label><input id="titulo" value={titulo} onChange={(evento) => setTitulo(evento.target.value)} placeholder="Ex.: Revisar hooks do React" /></div>
        <div className="field"><label htmlFor="tempo">Tempo estimado (minutos) *</label><input id="tempo" type="number" min="1" value={tempo} onChange={(evento) => setTempo(evento.target.value)} placeholder="Ex.: 45" /></div>
        <div className="field"><label htmlFor="prioridade">Prioridade *</label><select id="prioridade" value={prioridade} onChange={(evento) => setPrioridade(evento.target.value)}><option value="">Selecione a prioridade</option><option value="Alta">Alta</option><option value="Média">Média</option><option value="Baixa">Baixa</option></select></div>
        <label className="checkbox-field"><input type="checkbox" checked={finalizada} onChange={(evento) => setFinalizada(evento.target.checked)} /><span>Tarefa já finalizada</span></label>
        {erro && <div role="alert" className="error-box">{erro}</div>}
        {erroApi && <div role="alert" className="error-box">{erroApi}</div>}
        <button type="submit" className="btn-primary" disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar tarefa'}</button>
      </form>

      <div className="list-section">
        <h2>Tarefas cadastradas ({tarefas.length})</h2>
        {carregando ? <p className="muted">Carregando tarefas...</p> : null}
        {!carregando && tarefas.length === 0 && !erroApi ? <p className="muted">Nenhuma tarefa cadastrada ainda.</p> : null}
        {tarefas.length > 0 && (
          <ul className="task-list">{tarefas.map((tarefa) => (
            <li key={tarefa.id} className="card task-item">
              <div><strong className={tarefa.finalizada ? 'done' : ''}>{tarefa.titulo}</strong><p className="muted task-meta">Tempo estimado: {tarefa.tempo} min · Prioridade: <span className={`badge ${prioridadeClasse[tarefa.prioridade] || ''}`}>{tarefa.prioridade}</span></p></div>
              <div className="task-actions">
                <label className="task-toggle"><input type="checkbox" checked={tarefa.finalizada} readOnly /><span>{tarefa.finalizada ? 'Concluída' : 'Pendente'}</span></label>
                <button type="button" className="btn-secondary" onClick={() => handleToggleTarefa(tarefa)} disabled={alterandoId !== null}>{tarefa.finalizada ? 'Reabrir' : 'Marcar como concluída'}</button>
                <button type="button" className="btn-danger" onClick={() => handleExcluirTarefa(tarefa)} disabled={alterandoId !== null}>Excluir</button>
              </div>
            </li>
          ))}</ul>
        )}
      </div>
    </section>
  );
}
