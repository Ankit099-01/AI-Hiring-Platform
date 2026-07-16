const filters = [
  "All",
  "Upcoming",
  "Ongoing",
  "Completed",
];

function AssessmentFilter({
  selectedFilter,
  setSelectedFilter,
}) {
  return (
    <div className="flex flex-wrap gap-3">

      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setSelectedFilter(filter)}
          className={`px-5 py-2 rounded-full font-medium transition ${
            selectedFilter === filter
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white border hover:bg-gray-100"
          }`}
        >
          {filter}
        </button>
      ))}

    </div>
  );
}

export default AssessmentFilter;