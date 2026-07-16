import DashboardLayout from "../../../layouts/DashboardLayout";
import Sidebar from "../../../components/candidate/Sidebar";
import AssessmentTimer from "../../../components/candidate/assessment/AssessmentTimer";

function Instructions() {
  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <div className="max-w-5xl mx-auto">
        <AssessmentTimer />
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-md p-8">

          <h1 className="text-3xl font-bold text-gray-800">
            Assessment Instructions
          </h1>

          <p className="text-gray-500 mt-2">
            Please read all instructions carefully before starting the assessment.
          </p>

        </div>

        {/* Instructions Card */}
        <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

          <h2 className="text-2xl font-semibold mb-6">
            Important Guidelines
          </h2>

          <ul className="space-y-4 text-gray-700">

            <li>✅ The assessment contains both MCQ and Subjective questions.</li>

            <li>✅ Your answers are automatically saved.</li>

            <li>✅ You can switch between sections at any time.</li>

            <li>✅ You can review and edit your answers before submission.</li>

            <li>✅ The assessment has one common timer.</li>

            <li>✅ Do not refresh or close the browser during the assessment.</li>

            <li>✅ Click "Submit Assessment" before the timer ends.</li>

          </ul>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Instructions;