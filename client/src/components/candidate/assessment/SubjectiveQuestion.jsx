function SubjectiveQuestion({ question }) {
  return (
    <div>

      <textarea
        rows="8"
        placeholder="Type your answer here..."
        className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <p className="text-sm text-gray-500 mt-3">
        Maximum {question.maxWords} words
      </p>

    </div>
  );
}

export default SubjectiveQuestion;