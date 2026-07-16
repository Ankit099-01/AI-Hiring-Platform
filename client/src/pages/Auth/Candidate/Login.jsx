import { Link } from "react-router-dom";
import AuthLayout from "../../../layouts/AuthLayout";
import Input from "../../../components/common/Input";

function CandidateLogin() {
  return (
    <AuthLayout
      title="Candidate Login"
      subtitle="Login to continue your AI Hiring journey"
    >
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
      />

      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
      />

      <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
        Login
      </button>

      <p className="text-center mt-5">
        Don't have an account?{" "}
        <Link
          to="/candidate/register"
          className="text-blue-600 font-semibold hover:underline"
        >
          Register
        </Link>
      </p>
    </AuthLayout>
  );
}

export default CandidateLogin;