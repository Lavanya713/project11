import React from "react";

function App() {
  const student = {
    name: "Lavanya Vellanki",
    regNo: "2500032388",
    department: "Computer Science and Engineering",
  };

  const subjects = [
    { name: "Data Structures", attendance: 82 },
    { name: "Operating Systems", attendance: 74 },
    { name: "Database Systems", attendance: 68 },
    { name: "Computer Networks", attendance: 58 },
    { name: "Software Engineering", attendance: 91 },
  ];

  const getColor = (attendance) => {
    if (attendance > 75) return"bg-green-50 border-green-500 text-gray-1000";
    if (attendance >= 60 && attendance <= 75)
      return "bg-yellow-50 border-yellow-500 text-gray-1000";
    return "bg-red-50 border-red-500 text-gray-1000";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-2 shadow-lg">
        <h1 className="text-2xl font-bold text-center">
          Student Attendance Dashboard
        </h1>
        <div className="mt-3 text-center">
          <p><span className="font-semibold">Name:</span> {student.name}</p>
          <p><span className="font-semibold">Register No:</span> {student.regNo}</p>
          <p><span className="font-semibold">Department:</span> {student.department}</p>
        </div>
      </nav>

      {/* Content Section */}
      <div className="container mx-auto p-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-25">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className={`border-l-7 rounded-lg shadow-lg p-3 transition transform hover:scale-105 ${getColor(
              subject.attendance
            )}`}
          >
            <h2 className="text-xl font-bold mb-2">{subject.name}</h2>
            <p className="text-lg">
              Attendance:{" "}
              <span className="font-bold">{subject.attendance}%</span>
            </p>

            {/* Status Message */}
            <p className="mt-2 font-semibold">
              {subject.attendance > 75
                ? "😮Excellent Attendance"
                : subject.attendance >= 60
                ? "🙄ok not bad"
                : "⚠️Low Attendance!"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;