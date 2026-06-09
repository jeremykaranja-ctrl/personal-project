import "./App.css";

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "A full-stack online shopping platform with authentication and payment integration.",
    tech: "React, Node.js, MongoDB",
  },
  {
    title: "Task Manager",
    description:
      "A productivity application for managing daily tasks and projects.",
    tech: "React, Firebase",
  },
  {
    title: "Weather App",
    description:
      "Real-time weather forecast application using external APIs.",
    tech: "React, OpenWeather API",
  },
];

function App() {
  return (
    <div className="container">
      <header className="hero">
        <h1>John Doe</h1>
        <p>Frontend Developer | React Enthusiast</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          Passionate developer creating modern web applications and interactive
          user experiences.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <div className="skill-list">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Node.js</span>
          <span>Git</span>
        </div>
      </section>

      <section className="projects">
        <h2>Projects</h2>

        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.tech}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>Email: johndoe@email.com</p>
        <p>LinkedIn: linkedin.com/in/johndoe</p>
        <p>GitHub: github.com/johndoe</p>
      </section>

      <footer>
        <p>© 2026 John Doe. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f4f7fa;
  color: #333;
}

.container {
  width: 90%;
  max-width: 1200px;
  margin: auto;
}

.hero {
  text-align: center;
  padding: 80px 20px;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: white;
  border-radius: 12px;
  margin-top: 20px;
}

.hero h1 {
  font-size: 3rem;
}

.hero p {
  margin-top: 10px;
  font-size: 1.2rem;
}

section {
  margin: 50px 0;
}

h2 {
  margin-bottom: 20px;
  color: #2563eb;
}

.about p {
  line-height: 1.8;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-list span {
  background: #2563eb;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card h3 {
  margin-bottom: 10px;
}

.card p {
  margin-bottom: 15px;
}

.contact p {
  margin-bottom: 10px;
}

footer {
  text-align: center;
  padding: 30px;
  margin-top: 40px;
}
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);