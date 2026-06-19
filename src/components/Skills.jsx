function Skills() {
  const skills = [
    "Java",
    "Python",
    "React",
    "HTML",
    "CSS",
    "Problem Solving",
  ];

  return (
    <section id="skills" className="card">
      <h2>Skills</h2>

      <div className="skill-container">
        {skills.map((skill) => (
          <span key={skill} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;