import { useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Sidebar from "../../../components/candidate/Sidebar";
import ResumeAnalysis from "../../../components/candidate/resume/ResumeAnalysis";
function ResumeUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("❌ Only PDF, DOC and DOCX files are allowed.");
      setSelectedFile(null);
      setProgress(0);
      setUploadComplete(false);
      return;
    }

    // Reset previous upload
    setError("");
    setSelectedFile(file);
    setProgress(0);
    setUploadComplete(false);

    let value = 0;

    const interval = setInterval(() => {
      value += 10;

      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
        setUploadComplete(true);
      }
    }, 200);
  };

  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <div className="bg-white rounded-2xl shadow-md p-8">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800">
          Resume Upload
        </h1>

        <p className="text-gray-500 mt-2">
          Upload your resume to get AI analysis and resume score.
        </p>

        {/* Upload Box */}
        <div className="mt-8 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">

          <div className="text-6xl">📄</div>

          <h2 className="text-2xl font-semibold mt-4">
            Drag & Drop Resume
          </h2>

          <p className="text-gray-500 mt-3">
            or click below to choose a file
          </p>

          <input
            id="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={handleFileChange}
          />

          <label
            htmlFor="resume"
            className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg cursor-pointer transition"
          >
            Choose Resume
          </label>

          <p className="text-sm text-gray-400 mt-5">
            Supported: PDF, DOC, DOCX (Max 5 MB)
          </p>

          {/* Error Message */}
          {error && (
            <p className="mt-6 text-red-500 font-medium">
              {error}
            </p>
          )}

          {/* Selected File */}
          {selectedFile && (
            <div className="mt-6 bg-green-50 border border-green-300 rounded-lg p-4 text-left">

              <p className="font-semibold text-green-700">
                📄 {selectedFile.name}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>

            </div>
          )}

          {/* Upload Progress */}
          {selectedFile && progress > 0 && (
            <div className="mt-6">

              <div className="flex justify-between mb-2">

                <span className="text-sm font-medium text-gray-700">
                  Uploading Resume...
                </span>

                <span className="text-sm font-semibold text-blue-600">
                  {progress}%
                </span>

              </div>

              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

                <div
                  className="h-3 bg-blue-600 rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                ></div>

              </div>

            </div>
          )}
          {/* Upload Success */}
{uploadComplete && selectedFile && (
  <div className="mt-6 bg-green-50 border border-green-300 rounded-xl p-5 text-left">

    <h3 className="text-green-700 font-bold text-lg">
      ✅ Resume Uploaded Successfully
    </h3>

    <p className="mt-3 font-semibold">
      📄 {selectedFile.name}
    </p>

    <p className="text-gray-600 text-sm">
      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
    </p>

    <button
      onClick={() => setShowAnalysis(true)}
      className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition"
      >Analyze Resume
    </button>

  </div>
)}
        </div>
      </div>
      {showAnalysis && <ResumeAnalysis />}
    </DashboardLayout>
  );
}

export default ResumeUpload;