import { useRef, useState } from "react";
import "./DetalhesCurso.css";

/* ---------- Recursos oficiais ---------- */

const ASSETS = {
  images: {
    // Troque pela miniatura do vídeo deste curso, se for diferente da Home
    video: "/assets/images/video-thumb.png",
  },
  icons: {
    star: "/assets/icons/star.svg",
  },
};

/* ---------- Dados do curso ---------- */
/* Quando houver rota dinâmica (/cursos/:id), estes dados vêm da API */

const COURSE = {
  area: "Matemática",
  title: "Matemática para a Precisão: Medidas e Escalas na Metalurgia",
  startDate: "05/01/2026",
  certification: "SESI",
  about:
    "Explore nosso curso de Matemática para a Precisão: Medidas e Escalas na Metalurgia, perfeito para quem deseja se destacar nesse campo! Este programa abrangente foi desenvolvido para capacitar profissionais com as habilidades e conhecimentos fundamentais para garantir medições precisas e eficientes no ambiente metalúrgico.",
};

/* ---------- Dados da página ---------- */

const BENEFITS = [
  {
    icon: "award",
    title: "Certificação SESI",
    text: "Cursos com a melhor certificação do mercado industrial reconhecidos pelo SESI.",
  },
  {
    icon: "teacher",
    title: "Professores especialistas",
    text: "Contamos com professores reconhecidos por sua excelência no mercado.",
  },
  {
    icon: "support",
    title: "Suporte contínuo",
    text: "Você não está sozinho! Acompanhamento online durante todo o curso.",
  },
  {
    icon: "clock",
    title: "Flexibilidade",
    text: "Turmas presenciais e online com horários que se adaptam à sua rotina.",
  },
];

const ACCORDION = [
  {
    id: "modulos",
    title: "Módulos",
    items: [
      "Módulo 1 — Grandezas, unidades e conversões",
      "Módulo 2 — Proporção e escalas em desenhos técnicos",
      "Módulo 3 — Medidas de corte, furação e usinagem",
      "Módulo 4 — Tolerâncias e erros de medição",
    ],
  },
  {
    id: "aulas",
    title: "Aulas online e avaliações",
    items: [
      "Aulas gravadas e encontros ao vivo com o professor",
      "Exercícios práticos ao final de cada módulo",
      "Avaliação final com certificado SESI",
    ],
  },
  {
    id: "duvidas",
    title: "Dúvidas frequentes",
    items: [
      "Preciso de conhecimento prévio? Não, o curso começa do básico.",
      "Qual é a carga horária? Consulte a turma escolhida na matrícula.",
      "Como recebo o certificado? Ao concluir o curso, direto na Área do aluno.",
    ],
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

function Svg({ size = 24, children }) {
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
      {children}
    </svg>
  );
}

function ArrowRight({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M3 12h18M14 5l7 7-7 7" />
    </Svg>
  );
}

function ArrowLeft({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M21 12H3M10 5l-7 7 7 7" />
    </Svg>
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

function PlusIcon() {
  return (
    <Svg size={28}>
      <path d="M5 12h14" />
      <path className="cd-plus__v" d="M12 5v14" />
    </Svg>
  );
}

function BenefitIcon({ name }) {
  switch (name) {
    case "award":
      return (
        <Svg size={28}>
          <circle cx="12" cy="9" r="6" />
          <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
        </Svg>
      );
    case "teacher":
      return (
        <Svg size={28}>
          <path d="M22 9 12 4 2 9l10 5 10-5z" />
          <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
        </Svg>
      );
    case "support":
      return (
        <Svg size={28}>
          <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
          <rect x="3" y="14" width="4" height="6" rx="1.5" />
          <rect x="17" y="14" width="4" height="6" rx="1.5" />
        </Svg>
      );
    default:
      return (
        <Svg size={28}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </Svg>
      );
  }
}

function CalendarIcon() {
  return (
    <Svg size={20}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </Svg>
  );
}

function CertificateIcon() {
  return (
    <Svg size={20}>
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
    </Svg>
  );
}

/* ---------- Banner do curso ---------- */

function CourseHero() {
  return (
    <section id="inicio" className="cd-hero">
      <div className="container cd-hero__grid">
        <div className="cd-hero__info">
          <span className="cd-tag">{COURSE.area}</span>

          <h1>{COURSE.title}</h1>

          <ul className="cd-meta">
            <li>
              <CalendarIcon />
              <span>
                Início do curso: <strong>{COURSE.startDate}</strong>
              </span>
            </li>

            <li>
              <CertificateIcon />
              <span>
                Certificação: <strong>{COURSE.certification}</strong>
              </span>
            </li>
          </ul>

          <a href="/matricula" className="btn cd-btn--dark">
            Matricule-se
            <ArrowRight />
          </a>
        </div>

        <button
          type="button"
          className="cd-video"
          style={{
            "--img": `url("${ASSETS.images.video}")`,
          }}
          aria-label="Reproduzir vídeo do curso"
        >
          <span className="cd-video__play">
            <PlayIcon />
          </span>
        </button>
      </div>
    </section>
  );
}

/* ---------- Diferenciais ---------- */

function Benefits() {
  return (
    <section className="cd-benefits">
      <div className="container">
        <ul className="cd-benefits__grid">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title}>
              <span className="cd-benefits__icon">
                <BenefitIcon name={benefit.icon} />
              </span>

              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Sobre o curso ---------- */

function AccordionItem({ item, open, onToggle }) {
  const panelId = `cd-panel-${item.id}`;
  const buttonId = `cd-button-${item.id}`;

  return (
    <div className={`cd-accordion__item ${open ? "is-open" : ""}`}>
      <h3>
        <button
          type="button"
          id={buttonId}
          className="cd-accordion__button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          {item.title}
          <PlusIcon />
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="cd-accordion__panel"
      >
        <div className="cd-accordion__inner">
          <ul>
            {item.items.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function About() {
  const [openId, setOpenId] = useState(null);

  function toggle(id) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section id="sobre" className="cd-about">
      <div className="container cd-about__grid">
        <div>
          <h2>Sobre o curso</h2>
          <p>{COURSE.about}</p>
        </div>

        <div className="cd-accordion">
          {ACCORDION.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => toggle(item.id)}
            />
          ))}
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

    const card = element.querySelector(".cd-testimonial");
    const step = card ? card.offsetWidth + 18 : 330;

    element.scrollBy({
      left: dir * step,
      behavior: "smooth",
    });
  }

  return (
    <section className="cd-testimonials">
      <div className="container">
        <p className="cd-eyebrow">Depoimentos</p>
        <h2>Quem fez recomenda</h2>

        <ul className="cd-testimonials__track" ref={trackRef}>
          {TESTIMONIALS.map((testimonial) => (
            <li key={testimonial.name} className="cd-testimonial">
              <blockquote>“{testimonial.quote}”</blockquote>

              <div>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>

                <div
                  className="cd-stars"
                  role="img"
                  aria-label="5 de 5 estrelas"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <img key={star} src={ASSETS.icons.star} alt="" />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="cd-arrows">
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

/* ---------- Fale com a gente ---------- */

function Contact() {
  return (
    <section className="cd-contact">
      <div className="container">
        <p className="cd-eyebrow">Precisa de ajuda para decidir?</p>
        <h2>Fale com a gente</h2>

        <a href="/contato" className="btn btn--white">
          Mandar uma mensagem
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}

/* ---------- Barra de matrícula fixa ---------- */

function EnrollBar() {
  return (
    <div className="cd-enroll">
      <div className="container">
        <div className="cd-enroll__bar">
          <p>{COURSE.title}</p>

          <a href="/matricula" className="btn btn--white">
            Matricule-se
            <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Página Detalhes do curso ---------- */

export default function DetalhesCurso() {
  return (
    <main className="cd-page">
      <CourseHero />
      <Benefits />
      <About />
      <Testimonials />
      <Contact />
      <EnrollBar />
    </main>
  );
}