import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-3xl font-bold">
          AI Hiring Platform
        </h1>

        <div className="space-x-4">

          <Link to="/candidate/login">
            <button className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
              Candidate Login
            </button>
          </Link>

          <Link to="/recruiter/login">
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition">
              Recruiter Login
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;