import { useRef } from "react";
import "./styles/Work.css";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";

const projects = [
  {
    title: "Match 3 Saga",
    category: "Mobile Puzzle Game",
    image: "/images/match3saga.jpg",
    tags: ["Unity", "C#", "ScriptableObjects", "Event-Driven"],
    link: "https://deveshdusane.itch.io",
    grad: "linear-gradient(160deg, #f97316, #ef4444)",
    accent: "#fb923c",
  },
  {
    title: "Mini Golf",
    category: "3D Mobile Game",
    image: "/images/minigolf.png",
    tags: ["Unity", "C#", "Physics", "Rigidbody"],
    link: "https://deveshdusane.itch.io",
    grad: "linear-gradient(160deg, #22c55e, #0d9488)",
    accent: "#34d399",
  },
  {
    title: "Connect Balls",
    category: "Mobile Puzzle Game",
    image: "/images/connectballs.png",
    tags: ["Unity", "C#", "Touch Input", "ScriptableObjects"],
    link: "https://deveshdusane.itch.io",
    grad: "linear-gradient(160deg, #6366f1, #a855f7)",
    accent: "#a78bfa",
  },
];

const Work = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".work-card");
    const step = card ? card.offsetWidth + 28 : 360;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-strip-wrap">
          <span className="work-watermark">PROJECTS</span>

          <button
            className="work-nav work-nav-left"
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="work-nav work-nav-right"
            onClick={() => scroll(1)}
            aria-label="Scroll right"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="work-scroll" ref={scrollRef}>
            {projects.map((p, i) => (
              <article
                className="work-card"
                key={i}
                style={{
                  ["--accent" as string]: p.accent,
                  ["--grad" as string]: p.grad,
                }}
              >
                <div className="work-card-top">
                  <span className="work-card-cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <div className="work-card-shot">
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                </div>
                <div className="work-card-bottom">
                  <div className="work-card-tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <a
                    className="work-card-btn"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                  >
                    View on itch.io <MdArrowOutward />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
