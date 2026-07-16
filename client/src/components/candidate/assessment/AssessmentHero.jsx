import { Sparkles } from "lucide-react";

function AssessmentHero() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-blue-100 text-lg">
            Welcome Back 👋
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Ankit Singh
          </h1>

          <p className="mt-4 text-blue-100 text-lg max-w-2xl">
            You have assessments waiting for you.
            Complete them before the deadline and keep
            your recruitment process moving forward.
          </p>
        </div>

        <div className="hidden lg:flex w-24 h-24 rounded-full bg-white/20 items-center justify-center">
          <Sparkles size={45} />
        </div>

      </div>

    </div>
  );
}

export default AssessmentHero;