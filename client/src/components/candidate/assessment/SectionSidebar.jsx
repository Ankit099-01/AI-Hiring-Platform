import assessmentData from "../../../data/assessmentData";

function SectionSidebar() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold text-gray-800 mb-6">
        Assessment Sections
      </h2>

      <div className="space-y-4">

        {assessmentData.sections.map((section, index) => (

          <div
            key={section.id}
            className="border rounded-xl p-4 hover:bg-blue-50 cursor-pointer transition"
          >

            <h3 className="font-semibold text-gray-800">
              {index + 1}. {section.title}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {section.totalQuestions} Questions
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default SectionSidebar;