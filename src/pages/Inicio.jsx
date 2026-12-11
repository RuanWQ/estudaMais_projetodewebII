import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <section className="page card">
      <p className="eyebrow">Organize seus estudos</p>
      <h1>Estuda Mais</h1>
      <p className="muted">Cadastre tarefas, defina prioridades e acompanhe o que já foi concluído.</p>
      <Link to="/cadastro" className="btn-primary inline-btn">Ir para minhas tarefas</Link>
    </section>
  );
}
