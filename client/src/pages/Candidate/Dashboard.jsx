
import DashboardLayout from "../../layouts/DashboardLayout";
import Sidebar from "../../components/candidate/Sidebar";
import DashboardHeader from "../../components/candidate/DashboardHeader";
import DashboardCards from "../../components/candidate/DashboardCards";
import RecentActivity from "../../components/candidate/RecentActivity";
import UpcomingInterview from "../../components/candidate/UpcomingInterview";

function Dashboard() {
  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <DashboardHeader />

      <DashboardCards />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RecentActivity />
        <UpcomingInterview />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;

