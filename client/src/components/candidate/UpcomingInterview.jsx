function UpcomingInterview() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold mb-5">
        Upcoming Interview
      </h2>

      <div className="space-y-3">
        <p>
          <strong>Company:</strong> Google
        </p>

        <p>
          <strong>Role:</strong> Frontend Developer
        </p>

        <p>
          <strong>Date:</strong> Tomorrow
        </p>

        <p>
          <strong>Time:</strong> 11:00 AM
        </p>

        <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
          Join Interview
        </button>
      </div>
    </div>
  );
}

export default UpcomingInterview;