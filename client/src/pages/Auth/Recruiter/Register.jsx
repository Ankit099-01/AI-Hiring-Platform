import { Link } from "react-router-dom";
import AuthLayout from "../../../layouts/AuthLayout";
import Input from "../../../components/common/Input";

function RecruiterRegister() {
  return (
    <AuthLayout
      title="Recruiter Registration"
      subtitle="Create your recruiter account"
    >
      <Input
        label="Company Name"
        type="text"
        placeholder="Enter company name"
      />

      <Input
        label="Recruiter Name"
        type="text"
        placeholder="Enter your name"
      />

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
      />

      <Input
        label="Password"
        type="password"
        placeholder="Create password"
      />

      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm password"
      />

      <button className="w-full bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
        Register
      </button>

      <p className="text-center mt-5">
        Already have an account?{" "}
        <Link
          to="/recruiter/login"
          className="text-blue-600 font-semibold hover:underline"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

export default RecruiterRegister;