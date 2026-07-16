function RecentActivity() {
  const activities = [
    {
      title: "Resume Uploaded",
      time: "2 hours ago",
    },
    {
      title: "AI Test Completed",
      time: "Yesterday",
    },
    {
      title: "Interview Scheduled",
      time: "Today",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold mb-5">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activities.map((item, index) => (
          <div
            key={index}
            className="flex justify-between border-b pb-3"
          >
            <span>{item.title}</span>

            <span className="text-gray-500 text-sm">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;