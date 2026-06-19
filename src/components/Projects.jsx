function Projects() {
  const projects = [
    {
      title: "Expense Tracker",
      description:
        "A React application to manage and track daily expenses.",
    },
    {
      title: "Passenger Management System",
      description:
        "A Java application using Binary Search Trees to manage passenger records.",
    },
    {
      title: "Knowledge Representation System",
      description:
        "A Python project implementing graph-based and rule-based knowledge representation.",
    },
  ];

  return (
    <section id="projects" className="card">
      <h2>Projects</h2>

      {projects.map((project) => (
        <div key={project.title} className="project-card">
          <h3>{project.title}</h3>

          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;