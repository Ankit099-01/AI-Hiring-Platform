import { Link } from "react-router-dom";
import AuthLayout from "../../../layouts/AuthLayout";
import Input from "../../../components/common/Input";

function RecruiterLogin() {
  return (
    <AuthLayout
      title="Recruiter Login"
      subtitle="Login to manage candidates and interviews"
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

      <button className="w-full bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
        Login
      </button>

      <p className="text-center mt-5">
        Don't have an account?{" "}
        <Link
          to="/recruiter/register"
          className="text-blue-600 font-semibold hover:underline"
        >
          Register
        </Link>
      </p>
    </AuthLayout>
  );
}

export default RecruiterLogin;