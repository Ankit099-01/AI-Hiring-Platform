import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";

function AssessmentStats({ assessments }) {
  const total = assessments.length;

  const upcoming = assessments.filter(
    (item) => item.status === "Upcoming"
  ).length;

  const ongoing = assessments.filter(
    (item) => item.status === "Ongoing"
  ).length;

  const completed = assessments.filter(
    (item) => item.status === "Completed"
  ).length;

  const stats = [
    {
      title: "Total",
      value: total,
      icon: ClipboardList,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Upcoming",
      value: upcoming,
      icon: Clock3,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Ongoing",
      value: ongoing,
      icon: PlayCircle,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "bg-indigo-100 text-indigo-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-lg transition"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}
            >
              <Icon size={24} />
            </div>

            <p className="text-gray-500 mt-4 text-sm">
              {stat.title}
            </p>

            <h2 className="text-3xl font-bold mt-1">
              {stat.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}

export default AssessmentStats;