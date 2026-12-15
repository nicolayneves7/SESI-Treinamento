import { useMemo, useState } from "react";
import "./AVA.css";

/* ---------- Recursos oficiais ---------- */

const ASSETS = {
  images: {
    // Banner com a logo SESI já embutida na imagem
    banner: "/assets/images/banner-ava.png",
  },
};

/* ---------- Dados do curso ---------- */
/* Quando houver rota dinâmica (/ava/:cursoId), estes dados vêm da API */

const COURSE = {
  label: "Certificação",
  title: "Matemática para a Precisão: Medidas e Escalas na Metalurgia",
  backHref: "/",
};

const PLACEHOLDER_LESSONS = ["Conteúdo", "Exercícios", "Avaliação"];

function makeModule(n) {
  return {
    id: `m${n}`,
    title: `Módulo ${n}`,
    lessons: PLACEHOLDER_LESSONS.map((title, index) => ({
      id: `m${n}-${index + 1}`,
      title,
    })),
  };
}

const MODULES = [
  {
    id: "intro",
    title: "Introdução",
    lessons: [
      { id: "intro-1", title: "Introdução" },
      { id: "intro-2", title: "Boas práticas" },
      { id: "intro-3", title: "Extras" },
    ],
  },
  makeModule(1),
  makeModule(2),
  makeModule(3),
  makeModule(4),
  makeModule(5),
  makeModule(6),
];

/* Aulas já concluídas e aula aberta ao entrar */
const INITIAL_COMPLETED = ["intro-1"];
const INITIAL_LESSON = "intro-2";

/* ---------- Conteúdo das aulas ---------- */

const LESSON_CONTENT = {
  "intro-2": [
    {
      heading: "Boas práticas",
      paragraphs: [
        "Se você está interessado em se aprofundar em Matemática para a Precisão, especialmente em Medidas e Escalas na Metalurgia, aqui estão algumas dicas para maximizar sua experiência online. Primeiro, crie um espaço de estudo livre de distrações, onde você possa se concentrar totalmente no material.",
        "Estabeleça uma rotina de estudos, reservando horários específicos para assistir às aulas e realizar as atividades. Além disso, interaja com seus colegas e instrutores nos fóruns e chats disponíveis, pois isso enriquece o aprendizado e ajuda a esclarecer dúvidas. Não se esqueça de revisar o conteúdo regularmente e aplicar os conhecimentos em situações práticas sempre que possível.",
        "Por fim, mantenha-se atualizado sobre as novas técnicas e normas em medidas e escalas na metalurgia, já que essa área está sempre evoluindo. Com dedicação e as estratégias corretas, você estará preparado para se destacar no setor!",
      ],
    },
    {
      heading: "Recomendações",
      paragraphs: [
        "Se você está interessado em se aprofundar na matemática aplicada à metalurgia, aqui estão algumas dicas valiosas. Primeiro, escolha um curso que ofereça uma abordagem prática, com aulas que incluam exercícios e estudos de caso. Isso ajudará a entender como aplicar medidas e escalas na prática. Além disso, verifique se o curso é reconhecido por instituições relevantes, pois isso pode impactar sua formação e carreira.",
        "Outro aspecto importante é a experiência dos instrutores. Procure cursos que tenham profissionais com experiência no setor, pois eles podem compartilhar insights valiosos que vão além da teoria.",
        "Considere também a carga horária e a flexibilidade do curso. Se você trabalha, um curso que ofereça aulas noturnas ou aos finais de semana pode ser mais conveniente.",
        "Por fim, não se esqueça de se conectar com outros alunos e profissionais da área. Isso pode abrir portas e proporcionar um aprendizado ainda mais enriquecedor. Investir em um bom curso de matemática para a metalurgia é essencial para garantir precisão e eficiência no trabalho.",
      ],
    },
  ],
};

const FALLBACK_CONTENT = [
  {
    heading: "Conteúdo em preparação",
    paragraphs: ["O material desta aula estará disponível em breve."],
  },
];

/* ---------- Ícones de interface ---------- */

function Svg({ size = 20, children, fill = "none" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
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

function ArrowLeft() {
  return (
    <Svg size={22}>
      <path d="M21 12H3M10 5l-7 7 7 7" />
    </Svg>
  );
}

function SearchIcon() {
  return (
    <Svg size={18}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Svg>
  );
}

function LessonIcon({ status }) {
  if (status === "done") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path
          d="m7 12.5 3.2 3.2L17 9"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (status === "current") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M10 8l6 4-6 4z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

/* ---------- Cabeçalho da barra lateral ---------- */

function SidebarHeader({ progress }) {
  return (
    <div className="ava-side__head">
      <a href={COURSE.backHref} className="ava-back" aria-label="Voltar">
        <ArrowLeft />
      </a>

      <div className="ava-course">
        <p className="ava-course__label">{COURSE.label}</p>
        <h1>{COURSE.title}</h1>

        <div className="ava-progress">
          <div
            className="ava-progress__track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Progresso no curso"
          >
            <span style={{ width: `${progress}%` }} />
          </div>

          <span className="ava-progress__value">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Lista de módulos e aulas ---------- */

function Syllabus({ currentId, completed, onSelect }) {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(() => {
    const module = MODULES.find((item) =>
      item.lessons.some((lesson) => lesson.id === currentId),
    );

    return module ? module.id : MODULES[0].id;
  });

  const term = query.trim().toLowerCase();

  const visible = useMemo(() => {
    return MODULES.map((module, moduleIndex) => {
      const lessons = module.lessons.map((lesson, lessonIndex) => ({
        ...lesson,
        label: `${moduleIndex + 1}.${lessonIndex + 1} ${lesson.title}`,
      }));

      const heading = `${moduleIndex + 1}. ${module.title}`;

      if (!term) return { ...module, heading, lessons };

      const moduleMatches = heading.toLowerCase().includes(term);
      const matching = lessons.filter((lesson) =>
        lesson.label.toLowerCase().includes(term),
      );

      return {
        ...module,
        heading,
        lessons: moduleMatches ? lessons : matching,
        hidden: !moduleMatches && matching.length === 0,
      };
    }).filter((module) => !module.hidden);
  }, [term]);

  return (
    <>
      <div className="ava-search">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Buscar aulas"
        />
        <SearchIcon />
      </div>

      <nav aria-label="Conteúdo do curso">
        <ul className="ava-modules">
          {visible.map((module) => {
            const open = term ? true : openId === module.id;
            const panelId = `ava-panel-${module.id}`;

            return (
              <li key={module.id} className="ava-module">
                <button
                  type="button"
                  className="ava-module__button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenId((current) =>
                      current === module.id ? null : module.id,
                    )
                  }
                >
                  {module.heading}
                </button>

                {open && (
                  <ul id={panelId} className="ava-lessons">
                    {module.lessons.map((lesson) => {
                      const isCurrent = lesson.id === currentId;
                      const status = completed.includes(lesson.id)
                        ? "done"
                        : isCurrent
                          ? "current"
                          : "todo";

                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            className={`ava-lesson ${
                              isCurrent ? "is-current" : ""
                            }`}
                            aria-current={isCurrent ? "true" : undefined}
                            onClick={() => onSelect(lesson.id)}
                          >
                            <LessonIcon status={status} />
                            {lesson.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

/* ---------- Conteúdo da aula ---------- */

function Lesson({ lessonId }) {
  const sections = LESSON_CONTENT[lessonId] ?? FALLBACK_CONTENT;

  return (
    <article className="ava-lesson-content">
      <img className="ava-banner" src={ASSETS.images.banner} alt="" />

      {sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>

          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  );
}

/* ---------- Página AVA ---------- */

export default function AVA() {
  const [currentId, setCurrentId] = useState(INITIAL_LESSON);
  const [completed] = useState(INITIAL_COMPLETED);

  const totalLessons = MODULES.reduce(
    (total, module) => total + module.lessons.length,
    0,
  );

  const progress = Math.round((completed.length / totalLessons) * 100);

  function selectLesson(id) {
    setCurrentId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="ava">
      <aside className="ava-side">
        <SidebarHeader progress={progress} />

        <Syllabus
          currentId={currentId}
          completed={completed}
          onSelect={selectLesson}
        />
      </aside>

      <main className="ava-main">
        <Lesson lessonId={currentId} />
      </main>
    </div>
  );
}