import { useRef } from "react";
import "./Home.css";

/* ---------- Recursos oficiais ---------- */

const ASSETS = {
  images: {
    hero: "/assets/images/hero-image.png",
    video: "/assets/images/video-thumb.png",
  },
  icons: {
    math: "/assets/icons/icon-matematica-20px.svg",
    nature: "/assets/icons/icon-ciencias-natureza-20px.svg",
    certification: "/assets/icons/01-certificacao-red.svg",
    teachers: "/assets/icons/02-professores-red.svg",
    support: "/assets/icons/03-suporte-red.svg",
    star: "/assets/icons/star.svg",
  },
};

/* ---------- Dados dos cursos ---------- */

const COURSES = [
  {
    area: "Matemática",
    tone: "math",
    title: "Matemática para a Precisão: Medidas e Escalas na Metalurgia",
    text: "Aplicação de grandezas, proporções e escalas em processos de corte, furação e usinagem.",
  },
  {
    area: "Matemática",
    tone: "math",
    title: "Geometria e Modelagem no Design Têxtil",
    text: "Explora formas geométricas, simetria e padrões matemáticos presentes em tecidos e estampas.",
  },
  {
    area: "Matemática",
    tone: "math",
    title: "Estatística e Controle de Qualidade na Produção",
    text: "Leitura e interpretação de dados de controle de qualidade e produtividade.",
  },
  {
    area: "Ciências da Natureza",
    tone: "nature",
    title: "Física do Movimento e da Energia na Metalurgia",
    text: "Estudo de forças, atrito, calor e energia em máquinas, fornos e prensas.",
  },
  {
    area: "Ciências da Natureza",
    tone: "nature",
    title: "Química e Sustentabilidade na Indústria",
    text: "Estudo das reações químicas envolvidas nos processos de acabamento.",
  },
];

/* ---------- Dados da página ---------- */

const STATS = [
  { value: "25.000+", label: "Profissionais Capacitados" },
  { value: "500+", label: "Empresas parceiras" },
  { value: "4.8/5", label: "Avaliação média" },
  { value: "2.5M+", label: "Horas de capacitação" },
];

const FEATURES = [
  {
    icon: ASSETS.icons.certification,
    title: "Certificação SESI",
    text: "Cursos com a melhor certificação do mercado industrial reconhecidos pelo SESI.",
  },
  {
    icon: ASSETS.icons.teachers,
    title: "Professores especialistas",
    text: "Contamos com professores reconhecidos por sua excelência no mercado.",
  },
  {
    icon: ASSETS.icons.support,
    title: "Suporte contínuo",
    text: "Você não está sozinho! Acompanhamento online durante todo o curso.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "A experiência do curso foi incrível! As aulas foram muito bem estruturadas e o cronograma foi cuidadosamente planejado, facilitando muito o aprendizado.",
    name: "Lucas Pereira",
    role: "Analista na Empresa X",
  },
  {
    quote:
      "Concluir o curso foi uma jornada enriquecedora. As aulas eram dinâmicas e o horário foi organizado para maximizar nosso tempo de estudo.",
    name: "Mariana Costa",
    role: "Gestora na Empresa X",
  },
  {
    quote:
      "O curso superou minhas expectativas! As aulas eram bem elaboradas e o planejamento do horário ajudou a manter o foco e a produtividade.",
    name: "Thiago Almeida",
    role: "Técnico na Empresa X",
  },
  {
    quote:
      "Finalizar o curso foi uma experiência motivadora. As aulas foram muito bem preparadas e o cronograma foi ideal para o aprendizado.",
    name: "Fernanda Silva",
    role: "Analista na Empresa X",
  },
  {
    quote:
      "A conclusão do curso foi uma etapa gratificante. Tudo muito bem organizado, com horário pensado para facilitar o aprendizado.",
    name: "Gabriel Santos",
    role: "Analista na Empresa X",
  },
];

/* ---------- Ícones de interface ---------- */

function ArrowRight({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}

function ArrowLeft({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12H3M10 5l-7 7 7 7" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 4l13 8-13 8z" />
    </svg>
  );
}

function CourseAreaIcon({ tone }) {
  const icon =
    tone === "math" ? ASSETS.icons.math : ASSETS.icons.nature;

  return <img className="course-area-icon" src={icon} alt="" />;
}

/* ---------- Banner principal ---------- */

function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      style={{
        "--hero-img": `url("${ASSETS.images.hero}")`,
      }}
    >
      <div className="container hero__content">
        <h1>
          Impulsione
          <br />
          sua carreira
          <br />
          na indústria
        </h1>

        <p>
          Amplie seus conhecimentos com excelência na melhor plataforma
          de estudos da indústria brasileira
        </p>

        <a href="#cursos" className="btn btn--white">
          Conhecer cursos
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}

/* ---------- Cursos ---------- */

function Courses() {
  const trackRef = useRef(null);

  function scroll(dir) {
    const element = trackRef.current;

    if (!element) return;

    const card = element.querySelector(".course");
    const step = card ? card.offsetWidth + 18 : 330;

    element.scrollBy({
      left: dir * step,
      behavior: "smooth",
    });
  }

  return (
    <section id="cursos" className="courses">
      <div className="container">
        <h2>Principais cursos</h2>
      </div>

      <div className="container">
        <ul className="courses__track" ref={trackRef}>
          {COURSES.map((course) => (
            <li key={course.title} className="course">
              <span className={`tag tag--${course.tone}`}>
                <CourseAreaIcon tone={course.tone} />
                {course.area}
              </span>

              <div className="course__body">
                <h3>{course.title}</h3>
                <p>{course.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="courses__footer">
          <a href="/cursos" className="btn btn--outline-dark">
            Ver todos os cursos
          </a>

          <div className="arrows">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Cursos anteriores"
            >
              <ArrowLeft size={32} />
            </button>

            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Próximos cursos"
            >
              <ArrowRight size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Impacto e diferenciais ---------- */

function Impact() {
  return (
    <section id="sobre" className="impact">
      <div className="container impact__grid">
        <div className="impact__intro">
          <h2>Impacto transformador</h2>

          <p>
            Resultados que demonstram o sucesso da nossa metodologia
            de capacitação contínua para a indústria
          </p>
        </div>

        <div>
          <dl className="stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="stats__row">
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>

          <ul className="features">
            {FEATURES.map((feature) => (
              <li key={feature.title}>
                <span className="features__icon">
                  <img src={feature.icon} alt="" />
                </span>

                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Depoimentos ---------- */

function Testimonials() {
  const trackRef = useRef(null);

  function scroll(dir) {
    const element = trackRef.current;

    if (!element) return;

    const card = element.querySelector(".testimonial");
    const step = card ? card.offsetWidth + 18 : 330;

    element.scrollBy({
      left: dir * step,
      behavior: "smooth",
    });
  }

  return (
    <section className="testimonials">
      <div className="container">
        <p className="eyebrow">Depoimentos</p>
        <h2>Quem fez recomenda</h2>

        <ul className="testimonials__track" ref={trackRef}>
          {TESTIMONIALS.map((testimonial) => (
            <li key={testimonial.name} className="testimonial">
              <blockquote>
                “{testimonial.quote}”
              </blockquote>

              <div>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>

                <div
                  className="stars"
                  role="img"
                  aria-label="5 de 5 estrelas"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <img
                      key={star}
                      src={ASSETS.icons.star}
                      alt=""
                    />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="arrows arrows--right arrows--light">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Depoimentos anteriores"
          >
            <ArrowLeft size={32} />
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Próximos depoimentos"
          >
            <ArrowRight size={32} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Chamada para ação ---------- */

function CallToAction() {
  return (
    <section className="cta">
      <div className="container cta__grid">
        <div>
          <h2>Pronto para transformar sua carreira?</h2>

          <p>
            Junte-se a milhares de profissionais que já estão
            transformando a indústria através dos nossos cursos.
            Invista no seu futuro hoje mesmo!
          </p>

          <a href="/matricula" className="btn btn--white">
            Matricule-se
            <ArrowRight />
          </a>
        </div>

        <button
          type="button"
          className="cta__video"
          style={{
            "--img": `url("${ASSETS.images.video}")`,
          }}
          aria-label="Reproduzir vídeo"
        >
          <span className="cta__play">
            <PlayIcon />
          </span>
        </button>
      </div>
    </section>
  );
}

/* ---------- Página Home ---------- */

export default function Home() {
  return (
    <main>
      <Hero />
      <Courses />
      <Impact />
      <Testimonials />
      <CallToAction />
    </main>
  );
}