import DashboardLayout from "../../../layouts/DashboardLayout";
import Sidebar from "../../../components/candidate/Sidebar";
import AssessmentHeader from "../../../components/candidate/assessment/AssessmentHeader";
import AssessmentTimer from "../../../components/candidate/assessment/AssessmentTimer";
import SectionSidebar from "../../../components/candidate/assessment/SectionSidebar";
import QuestionCard from "../../../components/candidate/assessment/QuestionCard";

function AssessmentPage() {
  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <div className="max-w-7xl mx-auto space-y-6">

        <AssessmentHeader />

        <AssessmentTimer />

        <div className="grid grid-cols-12 gap-6">

          {/* Left Sidebar */}
          <div className="col-span-3">
            <SectionSidebar />
          </div>

          {/* Question Area */}
          <div className="col-span-9">

            <QuestionCard />

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default AssessmentPage;