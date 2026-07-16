function AssessmentSearch({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">

      <input
        type="text"
        placeholder="🔍 Search company or job role..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

    </div>
  );
}

export default AssessmentSearch;