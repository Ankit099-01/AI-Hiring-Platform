import { useNavigate } from "react-router-dom";
import {
  Building2,
  CalendarDays,
  Clock3,
  FileText,
  PlayCircle,
  Trophy,
} from "lucide-react";

function AssessmentCard({ assessment }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (assessment.status === "Upcoming") {
      navigate("/candidate/assessment/instructions");
    }
  };

  const progress = assessment.progress;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 p-6">

      {/* Header */}
      <div className="flex justify-between items-start">

        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-800">
            <Building2 size={22} className="text-blue-600" />
            {assessment.company}
          </h2>

          <p className="text-gray-500 mt-1">
            {assessment.jobRole}
          </p>
        </div>

        <span
          className={`px-4 py-1 rounded-full text-sm font-semibold
          ${
            assessment.status === "Upcoming"
              ? "bg-green-100 text-green-700"
              : assessment.status === "Ongoing"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {assessment.status}
        </span>

      </div>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-4 mt-6">

        <div className="flex items-center gap-2 text-gray-600">
          <CalendarDays size={18} />
          {assessment.date}
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Clock3 size={18} />
          {assessment.duration.value} {assessment.duration.unit}
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          ⭐ {assessment.difficulty}
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FileText size={18} />
          {assessment.totalQuestions} Questions
        </div>

      </div>

      {/* Progress */}
      <div className="mt-6">

        <div className="flex justify-between mb-2 text-sm font-medium">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

      {/* Score */}
      {assessment.status === "Completed" && (
        <div className="mt-5 text-lg font-semibold text-green-700">
          Score: {assessment.score}%
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleClick}
        disabled={assessment.status === "Locked"}
        className={`w-full mt-6 py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition
        ${
          assessment.status === "Upcoming"
            ? "bg-blue-600 hover:bg-blue-700 text-white"
            : assessment.status === "Ongoing"
            ? "bg-yellow-500 hover:bg-yellow-600 text-white"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        {assessment.status === "Completed" ? (
          <>
            <Trophy size={18} />
            View Result
          </>
        ) : (
          <>
            <PlayCircle size={18} />
            {assessment.status === "Upcoming"
              ? "Start Assessment"
              : "Resume Assessment"}
          </>
        )}
      </button>

    </div>
  );
}

export default AssessmentCard;