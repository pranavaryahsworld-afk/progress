import React, { useEffect, useState } from "react";
import {
  FaCheckCircle,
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
  const [assessmentData, setAssessmentData] = useState([]);
  const [assessmentServices, setAssessmentServices] = useState([]);
  const [otherServices, setOtherServices] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- MOCK / DASHBOARD DATA ---------------- */
  useEffect(() => {
    setTimeout(() => {
      setUser({ name: "Demo User", isPremium: false });

      /* 🔥 ONLY EDIT THIS ARRAY */
      const assessments = [
        { name: "Self-Assessment 5th to 7th", score: 80 },
        { name: "Self-Assessment 8th to 10th", score: 70 },
        { name: "Specialized Skills 11th to 12th", score: 90 },
        { name: "Career Path Assessment", score: 60 },
        { name: "Career", score: 40 },
                { name: "Path", score: 30 },

        // 👉 Add ANY new assessment here
        // { name: "Personality Test", score: 55 },
      ];

      setAssessmentData(assessments);

      /* ---------------- AUTO SERVICE BUILDER ---------------- */

      // 1️⃣ Self Assessments (first 3 only)
      const selfAssessments = assessments.slice(0, 3);

      // 2️⃣ Career Path (exact match)
      const careerPath = assessments.find(
        (a) => a.name === "Career Path Assessment"
      );

      // 3️⃣ Career (exact match)
      const career = assessments.find(
        (a) => a.name === "Career"
      );

      // 4️⃣ Remaining assessments (auto future-proof)
      const otherAssessmentServices = assessments.filter(
        (a) =>
          !selfAssessments.includes(a) &&
          a.name !== "Career Path Assessment" &&
          a.name !== "Career"
      );

      const serviceCards = [];

      if (selfAssessments.length) {
        serviceCards.push({
          id: "self-assessments",
          title: "Self Assessments",
          description: "Academic & skill evaluations",
          info: `${selfAssessments.length} Assessments Completed`,
        });
      }

      if (careerPath) {
        serviceCards.push({
          id: "career-path",
          title: "Career Path Assessment",
          description: "Career direction & suitability",
          info: `Score: ${careerPath.score}%`,
        });
      }

      if (career) {
        serviceCards.push({
          id: "career",
          title: "Career",
          description: "Career awareness & interests",
          info: `Score: ${career.score}%`,
        });
      }

      // 🔥 Any new assessment automatically becomes a service
      otherAssessmentServices.forEach((item, index) => {
        serviceCards.push({
          id: `assessment-${index}-${item.name}`,
          title: item.name,
          description: "Assessment progress",
          info: `Score: ${item.score}%`,
        });
      });

      setAssessmentServices(serviceCards);

      /* ---------------- OTHER SERVICES ---------------- */
      setOtherServices([
        {
          id: "skills",
          title: "Skill Learning Paths",
          description: "Skills you are learning",
          info: "Skills Completed: 3",
        },
        {
          id: "ai-career",
          title: "AI Career Recommendation",
          description: "AI suggested careers",
          info: "Frontend Developer, UI Engineer",
        },
        {
          id: "resume",
          title: "Resume Builder",
          description: "AI-powered resumes",
          info: "Resumes Created: 2",
          premium: true,
        },
        {
          id: "mock",
          title: "Mock Interviews",
          description: "Practice with AI",
          info: "Attempts: 3",
          premium: true,
        },
        {
          id: "pdf",
          title: "PDF Downloads",
          description: "Study materials",
          info: "Downloads: 5",
        },
      ]);

      setLoading(false);
    }, 800);
  }, []);

  if (loading) return <PageLoader />;

  /* ---------------- HELPERS ---------------- */
  const overallProgress = Math.round(
    assessmentData.reduce((sum, a) => sum + a.score, 0) /
      assessmentData.length
  );

  /* ---------------- STATUS BADGE ---------------- */
  const StatusBadge = ({ premium }) =>
    premium && !user.isPremium ? (
      <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full flex items-center gap-1">
        <FaLock size={10} /> Premium
      </span>
    ) : (
      <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full flex items-center gap-1">
        <FaCheckCircle size={10} /> Active
      </span>
    );

  /* ---------------- CARD ---------------- */
  const ActivityCard = ({ title, description, info, premium }) => (
    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition">
      <div className="flex justify-between mb-2">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <StatusBadge premium={premium} />
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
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

      {/* ASSESSMENT PROGRESS */}
      <div className="max-w-6xl mx-auto mb-10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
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
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-sky-700">
                  {overallProgress}%
                </span>
                <span className="text-xs text-gray-500">Average</span>
              </div>
            </div>
          </div>

          {/* BARS */}
          <div className="flex-grow space-y-4">
            {assessmentData.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{item.name}</span>
                  <span>{item.score}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICE ACTIVITY */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <FaFileAlt className="text-orange-500" />
          Service Activity
        </h2>

        {/* ASSESSMENT SERVICES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {assessmentServices.map((service) => (
            <ActivityCard key={service.id} {...service} />
          ))}
        </div>

        {/* OTHER SERVICES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherServices.map((service) => (
            <ActivityCard key={service.id} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
}
