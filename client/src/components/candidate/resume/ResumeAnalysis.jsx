function ResumeAnalysis() {
    const skills = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
];

const missingSkills = [
  "Docker",
  "AWS",
  "Kubernetes",
];

const suggestions = [
  "Add measurable achievements",
  "Improve project descriptions",
  "Add GitHub profile link",
];
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-2xl font-bold text-gray-800">
        🤖 AI Resume Analysis
      </h2>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Overall Score */}
        <div className="bg-blue-50 p-6 rounded-xl shadow-sm">

  <h3 className="text-lg font-semibold text-gray-700">
    Overall Score
  </h3>

  <p className="text-6xl font-extrabold text-blue-600 mt-4">
    86%
  </p>

  <p className="mt-3 text-green-600 font-semibold">
    ⭐ Excellent Resume
  </p>

  <div className="mt-5">

    <div className="w-full bg-gray-200 rounded-full h-3">

      <div
        className="bg-blue-600 h-3 rounded-full"
        style={{ width: "86%" }}
      ></div>

    </div>

    <p className="text-right text-sm text-gray-500 mt-2">
      ATS Score
    </p>

  </div>

</div>

        {/* Skills Found */}
        <div className="bg-green-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-3">
            Skills Found
          </h3>

        <div className="flex flex-wrap gap-3 mt-4">
  {skills.map((skill, index) => (
    <span
      key={index}
      className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow"
    >
      {skill}
    </span>
  ))}
</div>
        </div>

        {/* Missing Skills */}
        <div className="bg-red-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-3">
            Missing Skills
          </h3>

        <div className="flex flex-wrap gap-3 mt-4">
            {missingSkills.map((skill, index) => (
                <span
                    key={index}
                        className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow"
                    >
                    {skill}
                </span>
             ))}
        </div>
        </div>

        {/* Suggestions */}
        <div className="bg-yellow-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-3">
            AI Suggestions
          </h3>

          <div className="mt-4 space-y-3">
  {suggestions.map((item, index) => (
    <div
      key={index}
      className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm"
    >
      <div className="text-green-500 text-lg">
        ✔
      </div>

      <p className="text-gray-700">
        {item}
      </p>
    </div>
  ))}
</div>
        </div>

      </div>

    </div>
  );
}

export default ResumeAnalysis;