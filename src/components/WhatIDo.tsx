import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>GAMEPLAY PROGRAMMING</h3>
              <h4>Building Interactive Game Systems</h4>
              <p>
                Designing and implementing complete gameplay loops, puzzle
                mechanics, physics-based interactions, and mobile-optimized game
                systems from prototype to production-ready builds.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Unity 2D & 3D</div>
                <div className="what-tags">C#</div>
                <div className="what-tags">ScriptableObjects</div>
                <div className="what-tags">Physics & Rigidbody</div>
                <div className="what-tags">Touch Input</div>
                <div className="what-tags">UI Canvas</div>
                <div className="what-tags">Animation System</div>
                <div className="what-tags">Unity XR Toolkit</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>ARCHITECTURE & TOOLS</h3>
              <h4>Scalable & Modular Design</h4>
              <p>
                Building event-driven architectures, modular code systems, and
                optimized runtime performance. Also skilled in backend
                development with Java, Spring Boot, and web technologies.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Event-Driven Architecture</div>
                <div className="what-tags">Modular Design</div>
                <div className="what-tags">Performance Optimization</div>
                <div className="what-tags">Java</div>
                <div className="what-tags">JavaScript (Phaser)</div>
                <div className="what-tags">Git & GitHub</div>
                <div className="what-tags">Android Builds</div>
                <div className="what-tags">OOP Principles</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 2)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI DEVELOPMENT</h3>
              <h4>Agentic & Generative AI Systems</h4>
              <p>
                Building AI-powered products with agentic workflows, autonomous
                tool-using agents, and generative AI. Integrating LLMs into
                real applications with retrieval, prompt engineering, and
                multi-agent orchestration.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Agentic AI</div>
                <div className="what-tags">Generative AI</div>
                <div className="what-tags">LLM Integration</div>
                <div className="what-tags">Autonomous Agents</div>
                <div className="what-tags">Prompt Engineering</div>
                <div className="what-tags">RAG</div>
                <div className="what-tags">Multi-Agent Orchestration</div>
                <div className="what-tags">Python</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
