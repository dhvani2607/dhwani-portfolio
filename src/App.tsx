import "./App.css";

function App() {
  return (
    <div className="container">

      <header>
        <h1>Dhwani Jadav</h1>
        <h3>Software Developer • Cybersecurity • ICT Student</h3>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          Hi, I'm Dhwani Jadav. I'm an ICT student interested in software
          development and cybersecurity. I enjoy building projects and
          learning new technologies.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills">
          <span>Python</span>
          <span>SQL</span>
          <span>HTML</span>
          <span>Networking</span>
          <span>Java</span>
        </div>
      </section>

      <section>
        <h2>Projects</h2>
        <div className="projects">
          <div className="project-card">
            <h3>Spam Email Classifier</h3>
            <p>AI/ML project to classify spam emails automatically.</p>
          </div>

          <div className="project-card">
            <h3>E-commerce Website</h3>
            <p>Built a full-stack e-commerce site using modern web technologies.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Email: dhvani674@gmail.com</p>
      </section>

    </div>
  );
}

export default App;