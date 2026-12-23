import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import StudentShell from "./components/StudentShell.jsx";
import TeacherShell from "./components/TeacherShell.jsx";
import Auth from "./pages/Auth.jsx";
import Landing from "./pages/Landing.jsx";
import NotFound from "./pages/NotFound.jsx";
import Aptitude from "./pages/student/Practice.jsx";
import Assigned from "./pages/student/Assigned.jsx";
import Bookmarks from "./pages/student/Bookmarks.jsx";
import Coding from "./pages/student/Coding.jsx";
import StudentDashboard from "./pages/student/Dashboard.jsx";
import Interview from "./pages/student/Interview.jsx";
import Resources from "./pages/student/Resources.jsx";
import Results from "./pages/student/Results.jsx";
import ResumeBuilder from "./pages/student/ResumeBuilder.jsx";
import SkillGap from "./pages/student/SkillGap.jsx";
import SoftSkills from "./pages/SoftSkills.jsx";
import SoftSkillTest from "./pages/student/SoftSkillTest.jsx";
import VoiceInterview from "./pages/student/VoiceInterview.jsx";
import Announcements from "./pages/teacher/Announcements.jsx";
import AssignModules from "./pages/teacher/AssignModules.jsx";
import CreateQuestion from "./pages/teacher/CreateQuestion.jsx";
import TeacherDashboard from "./pages/teacher/Dashboard.jsx";
import Engagement from "./pages/teacher/Engagement.jsx";
import ManageQuestions from "./pages/teacher/ManageQuestions.jsx";
import TeacherResources from "./pages/teacher/TeacherResources.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Navigate to="/landing" replace />} />
      <Route path="/landing" element={<Landing />} />
      <Route path="/student-login" element={<Auth role="student" mode="login" />} />
      <Route path="/teacher-login" element={<Auth role="teacher" mode="login" />} />
      <Route path="/student-signup" element={<Auth role="student" mode="signup" />} />
      <Route path="/teacher-signup" element={<Auth role="teacher" mode="signup" />} />
      <Route element={<StudentShell />}>
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/aptitude" element={<Aptitude type="aptitude" title="Aptitude" />} />
        <Route path="/aptitude/test" element={<Aptitude type="aptitude" title="Aptitude" mode="test" />} />
        <Route path="/technical" element={<Aptitude type="technical" title="Technical" />} />
        <Route path="/technical/test" element={<Aptitude type="technical" title="Technical" mode="test" />} />
        <Route path="/hr" element={<Aptitude type="hr" title="HR" />} />
        <Route path="/hr/test" element={<Aptitude type="hr" title="HR" mode="test" />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/coding/test" element={<Coding mode="test" />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/voice-interview" element={<VoiceInterview />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/soft-skills" element={<SoftSkills role="student" />} />
        <Route path="/soft-skills/:id" element={<SoftSkillTest />} />
        <Route path="/soft-skills/:id/test" element={<SoftSkillTest mode="test" />} />
        <Route path="/results" element={<Results />} />
        <Route path="/results/:id" element={<Results />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/assigned" element={<Assigned />} />
      </Route>
      <Route element={<TeacherShell />}>
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="/create-question" element={<CreateQuestion />} />
        <Route path="/manage-questions" element={<ManageQuestions />} />
        <Route path="/assign-modules" element={<AssignModules />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/engagement" element={<Engagement />} />
        <Route path="/teacher-soft-skills" element={<SoftSkills role="teacher" />} />
        <Route path="/teacher-resources" element={<TeacherResources />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}
