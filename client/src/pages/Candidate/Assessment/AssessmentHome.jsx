import { useState } from "react";

import DashboardLayout from "../../../layouts/DashboardLayout";
import Sidebar from "../../../components/candidate/Sidebar";

import AssessmentHero from "../../../components/candidate/assessment/AssessmentHero";
import AssessmentStats from "../../../components/candidate/assessment/AssessmentStats";
import AssessmentSearch from "../../../components/candidate/assessment/AssessmentSearch";
import AssessmentSection from "../../../components/candidate/assessment/AssessmentSection";
import AssessmentFilter from "../../../components/candidate/assessment/AssessmentFilter";
import candidateAssessments from "../../../data/candidateAssessments";

function AssessmentHome() {
  // Search State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  
  // Filter assessments based on search
 const filteredAssessments = candidateAssessments.filter((assessment) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    assessment.company.toLowerCase().includes(search) ||
    assessment.jobRole.toLowerCase().includes(search);

  const matchesFilter =
    selectedFilter === "All" ||
    assessment.status === selectedFilter;

  return matchesSearch && matchesFilter;
});

  // Group filtered assessments
  const upcomingAssessments = filteredAssessments.filter(
    (assessment) => assessment.status === "Upcoming"
  );

  const ongoingAssessments = filteredAssessments.filter(
    (assessment) => assessment.status === "Ongoing"
  );

  const completedAssessments = filteredAssessments.filter(
    (assessment) => assessment.status === "Completed"
  );

  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Hero Section */}
        <AssessmentHero />

        {/* Statistics */}
        <AssessmentStats
          assessments={candidateAssessments}
        />

        {/* Search */}
        <AssessmentSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <AssessmentFilter
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />

        {/* Assessment Sections */}
        <div className="space-y-10">

  {(selectedFilter === "All" || selectedFilter === "Upcoming") && (
    <AssessmentSection
      title="Upcoming Assessments"
      color="bg-green-500"
      assessments={upcomingAssessments}
      emptyMessage="No upcoming assessments."
    />
  )}

  {(selectedFilter === "All" || selectedFilter === "Ongoing") && (
    <AssessmentSection
      title="Ongoing Assessments"
      color="bg-yellow-500"
      assessments={ongoingAssessments}
      emptyMessage="No ongoing assessments."
    />
  )}

  {(selectedFilter === "All" || selectedFilter === "Completed") && (
    <AssessmentSection
      title="Completed Assessments"
      color="bg-blue-500"
      assessments={completedAssessments}
      emptyMessage="No completed assessments."
    />
  )}

</div>

      </div>
    </DashboardLayout>
  );
}

export default AssessmentHome;