import React from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const projects = [
  {
    title: "Multimodal Legal Document Analyzer",
    description:
      "End-to-end pipeline for PDF parsing, OCR, NER, and argument mining with a searchable backend.",
    tech: ["Python", "spaCy", "Transformers", "MongoDB", "FastAPI"],
    link: "https://github.com/ARJ8102", // put actual repo later
  },
  {
    title: "Customer Churn Prediction Platform",
    description:
      "Synthetic data generation, ETL, feature engineering, and ML models in a containerized setup.",
    tech: ["Python", "PostgreSQL", "Scikit-learn", "Docker"],
    link: "https://github.com/ARJ8102",
  },
  {
    title: "Movie Recommendation System",
    description:
      "Hybrid recommendation engine with a clean UI for exploring personalized movie suggestions.",
    tech: ["Python", "Pandas", "Flask/Streamlit"],
    link: "https://github.com/ARJ8102",
  },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  return (
    <div className="page">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">AJ</div>
        <nav>
          {sections.map((s) => (
            <button
              key={s.id}
              className="nav-link"
              onClick={() => scrollToSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="content">
        {/* HOME */}
        <section id="home" className="section hero">
          <div className="hero-text">
            <p className="hero-tag">
              Machine Learning • Data Science • Full-Stack
            </p>
            <h1>Hi, I’m Atharva Jadhav 👋</h1>
            <p className="hero-sub">
              I build production-ready ML systems, data pipelines, and full-stack
              applications that turn ideas into working products.
            </p>
            <div className="hero-actions">
              <button onClick={() => scrollToSection("projects")}>
                View Projects
              </button>
              <a
                href="https://www.linkedin.com/in/atharvarj"
                target="_blank"
                rel="noreferrer"
                className="outline-btn"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-card">
              <p>Currently focusing on:</p>
              <ul>
                <li>🧠 ML & Deep Learning projects</li>
                <li>⚙️ MLOps, Docker, CI/CD</li>
                <li>🌐 Full-stack apps & portfolios</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <h2>About</h2>
          <p>
            I’m a Machine Learning Engineer / Data Scientist & full-stack
            developer who loves building real, end-to-end systems — from data
            collection and modeling to APIs and front-end experiences.
          </p>
          <p>
            Recently, I’ve worked on projects like a customer churn prediction
            platform, a multimodal legal document analyzer, and ML-driven
            research on PFAS filtration using nanofibers.
          </p>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="grid">
            <div className="card">
              <h3>ML & Data</h3>
              <p>
                Python, NumPy, Pandas, Scikit-learn, PyTorch, TensorFlow,
                XGBoost, MLflow, Jupyter
              </p>
            </div>
            <div className="card">
              <h3>Backend & Data Eng</h3>
              <p>
                FastAPI, Flask, PostgreSQL, MongoDB, REST APIs, ETL pipelines,
                Docker, Docker Compose
              </p>
            </div>
            <div className="card">
              <h3>Frontend</h3>
              <p>React, HTML, CSS, Tailwind CSS, basic UI/UX principles</p>
            </div>
            <div className="card">
              <h3>Tools & Cloud</h3>
              <p>Git, GitHub, GitHub Actions, AWS (S3, EC2, RDS), VS Code</p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <div className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p className="tech-list">{p.tech.join(" • ")}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="card-link"
                  >
                    View on GitHub →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <h2>Contact</h2>
          <p>
            Want to collaborate, discuss a project, or just chat about ML & dev?
            Drop me a message.
          </p>
          <ul className="contact-list">
            <li>
              📧{" "}
              <a href="mailto:atharvajadhav8102@gmail.com">
                atharvajadhav8102@gmail.com
              </a>
            </li>
            <li>
              💼{" "}
              <a
                href="https://www.linkedin.com/in/atharvarj"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/atharvarj
              </a>
            </li>
            <li>
              🐙{" "}
              <a
                href="https://github.com/ARJ8102"
                target="_blank"
                rel="noreferrer"
              >
                github.com/ARJ8102
              </a>
            </li>
          </ul>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Atharva Jadhav</p>
        </footer>
      </main>
    </div>
  );
}
