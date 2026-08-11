import Footer from "./components/Footer";
import Header from "./components/Header";
import StudentProfile from "./components/StudentProfile";
import profileImage from "./assets/Aman_.png";
import "./app.css";

const App = () => {
  const student = {
    name: "Aman",
    studentId: "CSE-001",
    department: "Computer Science and Engineering",
    email: "aman@example.com",
    image: profileImage,
  };

  const skills = ["JavaScript", "React", "HTML", "CSS", "Git"];

  const isActive = true;

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const submittedData = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    console.log("Submitted Information:", submittedData);

    event.target.reset();
  };
  return (
    <div className="app">
      <Header />

      <main className="container">
        {/* Student Profile */}
        <StudentProfile student={student} />

        {/* Active Status */}
        <section className="section-card">
          <h2>Student Status</h2>

          {isActive ? (
            <p className="active">Student is currently active.</p>
          ) : (
            <p className="inactive">Student is currently inactive.</p>
          )}
        </section>

        {/* Skills */}
        <section className="section-card">
          <h2>Skills</h2>

          <ul className="skills-list">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>

        {/* Form */}
        <section className="section-card">
          <h2>Contact Form</h2>

          <form onSubmit={handleSubmit} className="student-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message"
                rows="5"
                required></textarea>
            </div>

            <button type="submit" className="submit-button">
              Submit
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
