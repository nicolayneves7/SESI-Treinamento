import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const LOGOS = {
  primary: "/assets/logos/logo-sesi-industria-primary.svg",
  white: "/assets/logos/logo-sesi-industria-white.svg",
};

function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className="logo"
      aria-label="SESI Indústria - Página inicial"
    >
      <img
        src={light ? LOGOS.white : LOGOS.primary}
        alt="SESI Indústria"
      />
    </Link>
  );
}

export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 80);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`header ${solid ? "header--solid" : ""}`}>
      <div className="container header__inner">
        <Logo light={!solid} />

        <nav className="nav" aria-label="Navegação principal">
          <Link to="/">Início</Link>
          <Link to="/cursos/matematica">Cursos</Link>
          <Link to="/#sobre">Sobre</Link>

          <Link to="/area-do-aluno" className="btn btn--outline">
            Área do aluno
          </Link>
        </nav>
      </div>
    </header>
  );
}