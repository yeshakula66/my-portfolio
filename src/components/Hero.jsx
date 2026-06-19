import profile from "../assets/pofile1.jpeg";

function Hero() {
  return (
    <section className="hero">
      <img
        src={profile}
        alt="Akula Yeshwanth"
        className="profile-image"
      />

      <h1>Akula Yeshwanth</h1>

      <h3>B.Tech CSE Student</h3>

      <p>
        First-year Computer Science student at KL University with an
        interest in software development and problem solving using Java
        and Python.
      </p>
    </section>
  );
}

export default Hero;