import React, { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaLock,
  FaChartLine,
  FaFileAlt,
} from "react-icons/fa";

/* ---------------- LOADER ---------------- */
const PageLoader = () => (
  <div className="flex h-screen items-center justify-center bg-gray-50">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-500 border-t-transparent"></div>
  </div>
);

export default function MyActivity() {
  const [user, setUser] = useState(null);
  const [progressReport, setProgressReport] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ---------------- MOCK DATA ---------------- */
  useEffect(() => {
    setTimeout(() => {
      setUser({
        name: "Demo User",
        isPremium: false,
      });

      setProgressReport({
        categories: {
          "Self-Assessment 5th to 7th": 80,
          "Self-Assessment 8th to 10th": 70,
          "Specialized Skills 11th to 12th": 90,
          "Career Path Assessment": 60,
        },
      });

      setLoading(false);
    }, 800);
  }, []);

  if (loading) return <PageLoader />;

  /* ---------------- HELPERS ---------------- */
  const calculateOverallProgress = () => {
    const values = Object.values(progressReport.categories);
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  };

  const overallProgress = calculateOverallProgress();

  const selfAssessments = Object.entries(
    progressReport.categories
  ).filter(([name]) => name !== "Career Path Assessment");

  const careerScore =
    progressReport.categories["Career Path Assessment"];

  /* ---------------- STATUS BADGE ---------------- */
  const StatusBadge = ({ active, premium }) => {
    if (premium && !user.isPremium)
      return (
        <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full flex gap-2 items-center">
          <FaLock size={10} /> Premium
        </span>
      );

    if (active)
      return (
        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full flex gap-2 items-center">
          <FaCheckCircle size={10} /> Active
        </span>
      );

    return (
      <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full flex gap-2 items-center">
        <FaTimesCircle size={10} /> Inactive
      </span>
    );
  };

  /* ---------------- ACTIVITY CARD ---------------- */
  const ActivityCard = ({ title, description, info, premium }) => (
    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition">
      <div className="flex justify-between mb-2">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <StatusBadge active premium={premium} />
      </div>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <p className="text-sm font-medium text-gray-800">{info}</p>
    </div>
  );

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          📊 My Activity Dashboard
        </h1>
        <p className="text-gray-600 mt-1">Welcome back, {user.name}</p>
      </div>

      {/* ASSESSMENT PROGRESS (UNCHANGED UI) */}
      <div className="max-w-6xl mx-auto mb-10">
        <h2 className="text-xl font-bold mb-4 flex gap-2 items-center">
          <FaChartLine className="text-sky-600" />
          Assessment Progress
        </h2>

        <div className="bg-white rounded-2xl border p-6 flex flex-col md:flex-row gap-8">
          {/* CIRCLE */}
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  d="M18 2.0845a15.9155 15.9155 0 0131.831 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="text-sky-500"
                  strokeDasharray={`${overallProgress},100`}
                  d="M18 2.0845a15.9155 15.9155 0 0131.831 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <span className="text-3xl font-bold text-sky-700">
                  {overallProgress}%
                </span>
                <span className="text-xs text-gray-500">Average</span>
              </div>
            </div>
          </div>

          {/* BARS */}
          <div className="flex-grow space-y-4">
            {Object.entries(progressReport.categories).map(
              ([name, score]) => (
                <div key={name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{name}</span>
                    <span>{score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* SERVICE ACTIVITY */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold mb-4 flex gap-2 items-center">
          <FaFileAlt className="text-orange-500" />
          Service Activity
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* CAREER PATH AS SERVICE */}
          <ActivityCard
            title="Career Path Assessment"
            description="Career direction & suitability"
            info={`Score: ${careerScore}%`}
          />

          {/* SELF ASSESSMENTS AS SERVICE */}
          <ActivityCard
            title="Self Assessments"
            description="Academic & skill evaluations"
            info={`${selfAssessments.length} Assessments: 75%`}
          />

          <ActivityCard
            title="Career Roadmap"
            description="Your personalized career journey"
            info="Progress: 65%"
          />

          <ActivityCard
            title="Skill Learning Paths"
            description="Skills you are learning"
            info="Skills Completed: 3"
          />

          <ActivityCard
            title="AI Career Recommendation"
            description="AI suggested careers"
            info="Frontend Developer, UI Engineer"
          />

          <ActivityCard
            title="Resume Builder"
            description="AI-powered resumes"
            info="Resumes Created: 2"
            premium
          />

          <ActivityCard
            title="Mock Interviews"
            description="Practice with AI"
            info="Attempts: 3"
            premium
          />

          <ActivityCard
            title="PDF Downloads"
            description="Study materials"
            info="Downloads: 5"
          />
        </div>
      </div>
    </div>
  );
}
