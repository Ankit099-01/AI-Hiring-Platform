
function DashboardCards() {
  const cards = [
    {
      title: "Resume Score",
      value: "85%",
      color: "bg-green-500",
    },
    {
      title: "AI Tests",
      value: "3",
      color: "bg-blue-500",
    },
    {
      title: "Interviews",
      value: "2",
      color: "bg-purple-500",
    },
    {
      title: "Applications",
      value: "12",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow p-6"
        >
          <h2 className="text-gray-500">{card.title}</h2>

          <p className={`text-4xl font-bold mt-3 ${card.color.replace("bg-", "text-")}`}>
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;