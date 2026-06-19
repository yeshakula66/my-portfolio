function Certificates() {
  const certificates = [
    "AI Fundamentals",
    "Salesforce Fundamentals",
    "MuleSoft Basics",
  ];

  return (
    <section className="card">
      <h2>Certificates</h2>

      <ul>
        {certificates.map((certificate) => (
          <li key={certificate}>{certificate}</li>
        ))}
      </ul>
    </section>
  );
}

export default Certificates;