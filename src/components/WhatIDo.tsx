import "./styles/WhatIDo.css";
import { FaGamepad, FaCubes, FaRobot } from "react-icons/fa6";

const services = [
  {
    key: "game",
    icon: <FaGamepad />,
    subtitle: "Interactive Game Systems",
    title: "Gameplay Programming",
    desc: "Complete gameplay loops, puzzle & physics mechanics, and mobile-optimized systems — from prototype to production Android builds.",
    tags: ["Unity", "C#", "Physics", "ScriptableObjects"],
  },
  {
    key: "arch",
    icon: <FaCubes />,
    subtitle: "Scalable & Modular Design",
    title: "Architecture & Tools",
    desc: "Event-driven architectures, modular code systems, and optimized runtime performance built on clean OOP foundations.",
    tags: ["Event-Driven", "Modular", "Optimization", "Java"],
  },
  {
    key: "ai",
    icon: <FaRobot />,
    subtitle: "Agentic & Generative AI",
    title: "AI Development",
    desc: "Agentic workflows, autonomous tool-using agents, RAG, and LLM integration — shipped into real production applications.",
    tags: ["Agentic AI", "LLMs", "RAG", "Python"],
  },
];

const WhatIDo = () => {
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title what-title">
          WHAT
          <div>
            I <span className="do-h2">DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          {services.map((s) => (
            <div
              className={`wid-card wid-card--${s.key}`}
              key={s.key}
              data-cursor="disable"
            >
              <div className={`wid-visual wid-visual--${s.key}`}>
                <span className="wid-orbit"></span>
                <span className="wid-orbit wid-orbit2"></span>
                <span className="wid-icon">{s.icon}</span>
                <span className="wid-spark s1"></span>
                <span className="wid-spark s2"></span>
                <span className="wid-spark s3"></span>
              </div>
              <div className="wid-text">
                <h4 className="wid-sub">{s.subtitle}</h4>
                <h3 className="wid-title">{s.title}</h3>
                <p className="wid-desc">{s.desc}</p>
                <div className="wid-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
