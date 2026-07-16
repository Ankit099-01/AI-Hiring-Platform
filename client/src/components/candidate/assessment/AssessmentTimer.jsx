import { useEffect, useState } from "react";
import assessmentData from "../../../data/assessmentData";

function AssessmentTimer() {
  const totalSeconds = assessmentData.duration.value * 60;

  const [timeLeft, setTimeLeft] = useState(totalSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
      <h3 className="text-lg font-semibold text-gray-700">
        Time Remaining
      </h3>

      <p className="text-4xl font-bold text-red-500 mt-3">
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </p>
    </div>
  );
}

export default AssessmentTimer;