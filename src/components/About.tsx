import { useEffect } from "react";
import "./styles/About.css";
import { IoGameController } from "react-icons/io5";
import { FaRobot } from "react-icons/fa6";

const About = () => {
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".about-card");
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${-py * 9}deg`);
        card.style.setProperty("--ry", `${px * 9}deg`);
        card.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
        card.style.setProperty("--my", `${(py + 0.5) * 100}%`);
      };
      const onLeave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title about-title">About Me</h3>
        <p className="para about-intro">
          I'm Devesh — a Unity-certified game developer and AI engineer. I ship
          mobile games from prototype to production, and build AI-powered
          products driven by autonomous, tool-using agents.
        </p>

        <div className="about-cards">
          <div className="about-card about-card--game" data-cursor="disable">
            <div className="about-card-glow"></div>
            <div className="about-card-body">
              <div className="about-card-icon">
                <IoGameController />
              </div>
              <h4>Game Development</h4>
              <p>
                I architect and ship mobile games end-to-end — taking ideas from
                rapid prototype to optimized, production Android builds on Google
                Play.
              </p>
              <ul className="about-points">
                <li>
                  Modular, event-driven architecture powered by ScriptableObjects
                </li>
                <li>
                  Puzzle, physics &amp; touch-input gameplay systems and full
                  game loops
                </li>
                <li>
                  Game-state management with runtime performance &amp; memory
                  optimization
                </li>
              </ul>
              <div className="about-tags">
                <span>Unity</span>
                <span>C#</span>
                <span>ScriptableObjects</span>
                <span>Physics</span>
                <span>Optimization</span>
                <span>Google Play</span>
              </div>
            </div>
          </div>

          <div className="about-card about-card--ai" data-cursor="disable">
            <div className="about-card-glow"></div>
            <div className="about-card-body">
              <div className="about-card-icon">
                <FaRobot />
              </div>
              <h4>AI Development</h4>
              <p>
                I design and ship AI-powered products — autonomous agents that
                plan, reason, and use tools to get real work done inside
                production apps.
              </p>
              <ul className="about-points">
                <li>
                  Agentic workflows &amp; multi-agent orchestration
                </li>
                <li>
                  LLM integration with RAG, prompt engineering &amp; structured
                  output
                </li>
                <li>
                  Tool-using autonomous agents wired into real applications
                </li>
              </ul>
              <div className="about-tags">
                <span>Agentic AI</span>
                <span>LLMs</span>
                <span>RAG</span>
                <span>Multi-Agent</span>
                <span>Prompt Eng</span>
                <span>Python</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
