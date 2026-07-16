function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6 bg-gray-50">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">
        Hire Smarter with AI
      </h1>

      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        AI-powered hiring platform that analyzes resumes, conducts technical,
        aptitude, and English tests, and helps recruiters hire the best
        candidates efficiently.
      </p>

      <div className="flex gap-6">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          I'm a Candidate
        </button>

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
          I'm a Recruiter
        </button>
      </div>
    </section>
  );
}

export default Hero;