import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Cadastro from './pages/Cadastro';
import Sobre from './pages/Sobre';
import NaoEncontrado from './pages/NaoEncontrado';
import tarefasService from './services/tarefasService';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <NavLink to="/" className="logo">Estuda Mais</NavLink>
        <nav className="nav-links" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/cadastro">Cadastro</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cadastro" element={<Cadastro servico={tarefasService} />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
