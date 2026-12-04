import { Link } from 'react-router-dom';

export default function NaoEncontrado() {
  return (
    <section className="page card">
      <h1>404 — Página não encontrada</h1>
      <p className="muted">
        O endereço acessado não existe nesta aplicação.
      </p>
      <Link to="/" className="btn-primary inline-btn">
        Voltar para o Início
      </Link>
    </section>
  );
}
