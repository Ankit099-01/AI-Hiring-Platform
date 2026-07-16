import DashboardLayout from "../../../layouts/DashboardLayout";
import Sidebar from "../../../components/candidate/Sidebar";

function ResumeScore() {
  return (
    <DashboardLayout sidebar={<Sidebar />}>

      <div className="space-y-8">

        {/* Page Heading */}
        <div className="bg-white rounded-2xl shadow-md p-8">

          <h1 className="text-3xl font-bold text-gray-800">
            Resume Score
          </h1>

          <p className="text-gray-500 mt-2">
            Track your ATS score and AI resume analysis.
          </p>

        </div>

        {/* Score Section */}
        <div className="bg-white rounded-2xl shadow-md p-8">

  <div className="flex items-center justify-between">

    <div>

      <h2 className="text-2xl font-semibold text-gray-800">
        Overall ATS Score
      </h2>

      <p className="text-gray-500 mt-2">
        Based on AI Resume Analysis
      </p>

    </div>

    <div className="text-right">

      <h1 className="text-6xl font-extrabold text-blue-600">
        86%
      </h1>

      <span className="inline-block mt-3 px-4 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
        Excellent
      </span>

    </div>

  </div>

  <div className="mt-8">

    <div className="w-full bg-gray-200 rounded-full h-4">

      <div
        className="bg-blue-600 h-4 rounded-full transition-all duration-500"
        style={{ width: "86%" }}
      ></div>

    </div>

    <div className="flex justify-between text-sm text-gray-500 mt-2">
      <span>0%</span>
      <span>100%</span>
    </div>

  </div>

</div>

        {/* Resume Strength */}
        <div className="bg-white rounded-2xl shadow-md p-8">

  <h2 className="text-2xl font-semibold text-gray-800">
    Resume Strength
  </h2>

  <div className="mt-8 space-y-6">

    {[
      { title: "Formatting", score: 95 },
      { title: "Keywords", score: 82 },
      { title: "Experience", score: 74 },
      { title: "Projects", score: 65 },
      { title: "Education", score: 90 },
    ].map((item, index) => (

      <div key={index}>

        <div className="flex justify-between mb-2">

          <span className="font-medium text-gray-700">
            {item.title}
          </span>

          <span className="font-semibold text-blue-600">
            {item.score}%
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">

          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${item.score}%` }}
          ></div>

        </div>

      </div>

    ))}

  </div>

</div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl shadow-md p-8">

  <h2 className="text-2xl font-semibold text-gray-800">
    AI Suggestions
  </h2>

  <div className="mt-6 space-y-4">

    {[
      "Add more measurable achievements.",
      "Include GitHub and LinkedIn profile links.",
      "Use more job-specific keywords.",
      "Improve project descriptions with impact.",
      "Keep resume length to one page.",
    ].map((tip, index) => (

      <div
        key={index}
        className="flex items-center gap-4 bg-green-50 p-4 rounded-xl border border-green-100"
      >

        <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
          ✓
        </div>

        <p className="text-gray-700">
          {tip}
        </p>

      </div>

    ))}

  </div>

</div>

      </div>

    </DashboardLayout>
  );
}

export default ResumeScore;