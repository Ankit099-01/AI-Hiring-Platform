import assessmentData from "../../../data/assessmentData";
import MCQQuestion from "./MCQQuestion";
import SubjectiveQuestion from "./SubjectiveQuestion";

function QuestionCard() {
  // Temporary: show first section, first question
  const currentQuestion = assessmentData.sections[0].questions[0];

  return (
    <div className="bg-white rounded-2xl shadow-md p-8">

      <div className="mb-6">
        <p className="text-sm text-gray-500">
          Question 1
        </p>

        <h2 className="text-2xl font-semibold mt-2">
          {currentQuestion.question}
        </h2>
      </div>

      {currentQuestion.options ? (
        <MCQQuestion question={currentQuestion} />
      ) : (
        <SubjectiveQuestion question={currentQuestion} />
      )}

    </div>
  );
}

export default QuestionCard;