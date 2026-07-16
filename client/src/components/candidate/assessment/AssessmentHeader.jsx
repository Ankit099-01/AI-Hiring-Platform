import assessmentData from "../../../data/assessmentData";

function AssessmentHeader() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

        {/* Left Side */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {assessmentData.company}
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            {assessmentData.jobRole}
          </p>
        </div>

        {/* Right Side */}
        <div className="grid grid-cols-2 gap-6">

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Difficulty
            </p>

            <p className="font-bold text-blue-600 text-lg">
              {assessmentData.difficulty}
            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Duration
            </p>

            <p className="font-bold text-red-500 text-lg">
              {assessmentData.duration.value} {assessmentData.duration.unit}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default AssessmentHeader;