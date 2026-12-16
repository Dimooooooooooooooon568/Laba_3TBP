import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="app-header">
      <h1>Аналізатор тексту</h1>
      <p>Лабораторна робота №3 | Варіант 6 | React</p>
      <nav>
        <NavLink to="/" end>Аналізатор</NavLink>
      </nav>
    </header>
  );
}
