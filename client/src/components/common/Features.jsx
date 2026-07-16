function Features() {
  const features = [
    {
      title: "AI Resume Analysis",
      description: "Upload your resume and get an AI-powered evaluation.",
    },
    {
      title: "Technical Test",
      description: "Take programming or domain-specific technical tests.",
    },
    {
      title: "Aptitude Test",
      description: "Solve aptitude questions to evaluate logical thinking.",
    },
    {
      title: "English Assessment",
      description: "Test communication and grammar skills.",
    },
    {
      title: "Live HR Interview",
      description: "Attend an online interview with recruiters.",
    },
    {
      title: "Performance Report",
      description: "View detailed scores and AI feedback after each test.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        Platform Features
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-100 p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;