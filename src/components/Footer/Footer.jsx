import "./Footer.css";

const ASSETS = {
  logos: {
    white: "/assets/logos/logo-sesi-industria-white.svg",
  },
  icons: {
    linkedin: "/assets/icons/icon-linkedIn-24px.svg",
    instagram: "/assets/icons/icon-instagram-24px.svg",
    facebook: "/assets/icons/icon-facebook-24px.svg",
  },
};

const FOOTER_NAV = [
  "Início",
  "Certificação",
  "Cursos",
  "Sobre",
  "Blog",
];

const FOOTER_COURSES = [
  "Cultura Organizacional",
  "Ferramentas Google para Produtividade",
  "Excel Básico ao Avançado",
  "Trabalho em Equipe e Colaboração",
  "Gestão do Tempo e Produtividade",
  "Comunicação Assertiva",
  "Inteligência Emocional no Trabalho",
];

const FOOTER_SUPPORT = [
  "Termos de Uso",
  "Política de Privacidade",
  "Trabalhe Conosco",
  "Fale Conosco",
  "Central de Ajuda",
];

function Logo() {
  return (
    <a
      href="#inicio"
      className="logo"
      aria-label="SESI Indústria - Página inicial"
    >
      <img
        src={ASSETS.logos.white}
        alt="SESI Indústria"
      />
    </a>
  );
}

function Social({ type, label }) {
  return (
    <a href="#" aria-label={label}>
      <img src={ASSETS.icons[type]} alt="" />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo />
            <p>contato@sesindustria.com.br</p>
            <p>Av. Paulista, 1313</p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h4>Navegação</h4>
            <ul>
              {FOOTER_NAV.map((item) => (
                <li key={item}>
                  <a href="#inicio">{item}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Cursos populares">
            <h4>Cursos populares</h4>
            <ul>
              {FOOTER_COURSES.map((item) => (
                <li key={item}>
                  <a href="/cursos">{item}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Suporte">
            <h4>Suporte</h4>
            <ul>
              {FOOTER_SUPPORT.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            <span className="footer__sesi">SESI</span>
            Todos os direitos reservados.
          </p>

          <div className="footer__social">
            <Social type="linkedin" label="LinkedIn" />
            <Social type="instagram" label="Instagram" />
            <Social type="facebook" label="Facebook" />
          </div>
        </div>
      </div>
    </footer>
  );
}