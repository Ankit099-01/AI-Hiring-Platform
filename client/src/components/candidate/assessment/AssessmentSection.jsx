import AssessmentCard from "./AssessmentCard";

function AssessmentSection({
  title,
  color,
  assessments,
  emptyMessage,
}) {
  return (
    <div className="space-y-5">

      {/* Section Header */}
      <div className="flex items-center gap-3">

        <div className={`w-4 h-4 rounded-full ${color}`}></div>

        <h2 className="text-2xl font-bold text-gray-800">
          {title}
        </h2>

        <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">
          {assessments.length}
        </span>

      </div>

      {/* Empty State */}
      {assessments.length === 0 ? (
        <div className="bg-white border rounded-2xl p-8 text-center text-gray-500">
          {emptyMessage}
        </div>
      ) : (
        <div className="space-y-6">
          {assessments.map((assessment) => (
            <AssessmentCard
              key={assessment.id}
              assessment={assessment}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default AssessmentSection;