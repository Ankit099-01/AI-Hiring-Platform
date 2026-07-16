import AuthLayout from "../../../layouts/AuthLayout";
import Input from "../../../components/common/Input";

function CandidateRegister() {
  return (
    <AuthLayout
      title="Candidate Registration"
      subtitle="Create your AI Hiring account"
    >
      <Input
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
      />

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

      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
      />

      <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
        Register
      </button>
    </AuthLayout>
  );
}

export default CandidateRegister;