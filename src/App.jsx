import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Cadastro from './pages/Cadastro';
import NaoEncontrado from './pages/NaoEncontrado';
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
          <Route path="/" element={<Cadastro />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
