function MCQQuestion({ question }) {
  return (
    <div className="space-y-4">

      {question.options.map((option, index) => (

        <label
          key={index}
          className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-blue-50 transition"
        >
          <input
            type="radio"
            name={`question-${question.id}`}
          />

          <span>{option}</span>

        </label>

      ))}

    </div>
  );
}

export default MCQQuestion;