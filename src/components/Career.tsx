import "./styles/Career.css";
import { FaGamepad, FaCode, FaGraduationCap } from "react-icons/fa6";

const milestones = [
  {
    role: "Game Developer / AI Developer",
    org: "Funcell Games",
    year: "2026 – Present",
    desc: "Mobile games in Unity + AI-powered products — agentic workflows, generative AI & LLM integration, and autonomous tool-using agents.",
    icon: <FaGamepad />,
    accent: "#2dd4bf",
    current: true,
  },
  {
    role: "Software Development Intern",
    org: "MiniOrange Pvt Ltd, Pune",
    year: "2025",
    desc: "Enhanced the Jira Issue Exporter plugin with Java & the Atlassian SDK — improved data-reporting speed by 30% and optimized production code.",
    icon: <FaCode />,
    accent: "#22d3ee",
  },
  {
    role: "Software Developer Intern",
    org: "Mechrocker Technology, Jalgaon",
    year: "2024",
    desc: "Built & maintained web apps with Java, Spring Boot, Spring MVC & REST — backend systems grounded in solid OOP and architecture.",
    icon: <FaCode />,
    accent: "#38bdf8",
  },
  {
    role: "Master of Computer Application",
    org: "North Maharashtra University — CGPA 8.59",
    year: "2022 – 2024",
    desc: "Postgraduate studies in Computer Application, Jalgaon.",
    icon: <FaGraduationCap />,
    accent: "#a78bfa",
  },
  {
    role: "Bachelor of Computer Application",
    org: "North Maharashtra University — CGPA 9.01",
    year: "2019 – 2022",
    desc: "Undergraduate studies — where the journey began.",
    icon: <FaGraduationCap />,
    accent: "#c084fc",
  },
];

const Career = () => {
  const total = milestones.length;
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-map">
          <div className="quest">
            <div className="quest-route">
              <span className="quest-route-pulse"></span>
            </div>

            {milestones.map((m, i) => (
              <div
                className={`career-info-box quest-level ${
                  i % 2 === 0 ? "left" : "right"
                } ${m.current ? "current" : ""}`}
                key={i}
                style={{ ["--accent" as string]: m.accent }}
              >
                <div className="quest-node" data-cursor="disable">
                  <span className="quest-node-ring"></span>
                  <span className="quest-node-icon">{m.icon}</span>
                  <span className="quest-node-lvl">LVL {total - i}</span>
                </div>

                <div className="quest-card">
                  <span className="quest-year">{m.year}</span>
                  <h4>{m.role}</h4>
                  <h5>{m.org}</h5>
                  <p>{m.desc}</p>
                  {m.current && (
                    <span className="quest-current">● You are here</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
