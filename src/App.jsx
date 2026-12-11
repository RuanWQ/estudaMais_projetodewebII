import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Cadastro from './pages/Cadastro';
import NaoEncontrado from './pages/NaoEncontrado';
import tarefasService from './services/tarefasService';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <span className="logo">Estuda Mais</span>
        <nav className="nav-links">
          <NavLink to="/cadastro">Cadastro</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Cadastro servico={tarefasService} />} />
          <Route path="/cadastro" element={<Cadastro servico={tarefasService} />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
