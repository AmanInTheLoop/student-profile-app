import { useState } from "react";
import StudentInfo from "./StudentInfo";

const StudentProfile = ({ student }) => {
  const [showDetails, setShowDetails] = useState(true);
  const [message, setMessage] = useState("");

  const handleSayHello = () => {
    setMessage("Hello, welcome to my React application");
  };
  return (
    <section className="profile-card">
      <img
        src={student.image}
        alt={`${student.name}'s profile`}
        className="profile-image"
      />

      <StudentInfo
        name={student.name}
        studentId={student.studentId}
        department={student.department}
        email={student.email}
      />

      <button onClick={() => setShowDetails(!showDetails)} className="button">
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <div className="details">
          <p>
            <strong>Student:</strong> {student.name}
          </p>
          <p>
            <strong>Department:</strong> {student.department}
          </p>
          <p>
            <strong>Email:</strong> {student.email}
          </p>
        </div>
      )}

      <button onClick={handleSayHello} className="button hello-button">
        Say Hello
      </button>

      {message && <p className="hello-message">{message}</p>}
    </section>
  );
};

export default StudentProfile;
