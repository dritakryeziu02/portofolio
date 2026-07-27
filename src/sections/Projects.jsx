import weatherImage from "../img/weather-app.png";
import greenLandImage from "../img/greenland-e-commerce.png";
import expensesImage from "../img/expenses-app.png";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Weather App",
      description:
        "A weather application that displays real-time weather information using WeatherAPI.",
      image: weatherImage,
      technologies: "React • Node.js • Express",
      github: "https://github.com/dritakryeziu02/weather-app",
      live: "",
    },

    {
      id: 2,
      title: "Green Land E-Commerce",
      description:
        "Responsive online store with product categories, shopping cart, and checkout using the DummyJSON API.",
      technologies: "HTML • CSS • JavaScript • DummyJSON API",
      image: greenLandImage,
      github: "https://github.com/dritakryeziu02/green-land-e-commerce",
      live: "",
    },

    {
      id: 3,
      title: "Expenses Tracker",
      description:
        "Full-stack expense tracking application with authentication, financial dashboard, categories, charts, and transaction management.",
      technologies: "React • Node.js • Express • PostgreSQL • Chart.js",
      image: expensesImage,
      github: "https://github.com/dritakryeziu02/expenses-app",
      live: "",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>Featured Projects</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <small>{project.technologies}</small>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-project"
              >
                GitHub
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-project"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
