
import AssessmentHome from "./pages/Candidate/Assessment/AssessmentHome";
import Instructions from "./pages/Candidate/Assessment/Instructions";
import ResumeScore from "./pages/Candidate/Resume/ResumeScore";
import ResumeUpload from "./pages/Candidate/Resume/ResumeUpload";
import Dashboard from "./pages/Candidate/Dashboard";
import { Routes, Route } from "react-router-dom";
import AssessmentPage from "./pages/Candidate/Assessment/AssessmentPage";

import Home from "./pages/Home/Home";

import CandidateLogin from "./pages/Auth/Candidate/Login";
import CandidateRegister from "./pages/Auth/Candidate/Register";

import RecruiterLogin from "./pages/Auth/Recruiter/Login";
import RecruiterRegister from "./pages/Auth/Recruiter/Register";

import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      
      <Route path="/candidate/assessment/test" element={<AssessmentPage />}/>
      <Route path="/candidate/assessment" element={<AssessmentHome />}/>
      <Route path="/candidate/assessment/instructions" element={<Instructions />}/>
      <Route path="/candidate/score" element={<ResumeScore />}/>
      <Route path="/candidate/resume-upload" element={<ResumeUpload />}/>
      <Route path="/candidate/login" element={<CandidateLogin />} />
      <Route path="/candidate/register" element={<CandidateRegister />} />
      <Route path="/candidate/dashboard" element={<Dashboard />} />
      <Route path="/recruiter/login" element={<RecruiterLogin />} />
      <Route path="/recruiter/register" element={<RecruiterRegister />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;