const Hero = () => {
  return (
    <section id="home" className="hero">
      <h2>Hello, I'm</h2>

      <h1>Drita Kryeziu</h1>

      <p className="hero-role">
        Frontend Developer | Computer Science Graduate
      </p>

      <p className="fade-text">
        Computer Science and Engineering graduate passionate about building
        modern, responsive, and user-friendly web applications.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn">
          View Projects
        </a>

        <a href="/Drita_Kryeziu__cv.pdf" className="btn-secondary" download>
          Download CV
        </a>
      </div>
    </section>
  );
};

export default Hero;
