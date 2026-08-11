const StudentInfo = ({ name, studentId, department, email }) => {
  return (
    <div className="student-info">
      <h2>{name}</h2>
      <p>
        <span>Student ID:</span> {studentId}
      </p>
      <p>
        <span>Department: </span>
        {department}
      </p>
      <p>
        <span>Email:</span>
        {email}
      </p>
    </div>
  );
};

export default StudentInfo;
