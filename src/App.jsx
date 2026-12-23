import { Navigate, Route, Routes } from "react-router-dom";
import StudentShell from "./components/StudentShell.jsx";
import TeacherShell from "./components/TeacherShell.jsx";
import Auth from "./pages/Auth.jsx";
import Landing from "./pages/Landing.jsx";
import Aptitude from "./pages/student/Practice.jsx";
import Assigned from "./pages/student/Assigned.jsx";
import Bookmarks from "./pages/student/Bookmarks.jsx";
import Coding from "./pages/student/Coding.jsx";
import StudentDashboard from "./pages/student/Dashboard.jsx";
import Resources from "./pages/student/Resources.jsx";
import ResumeBuilder from "./pages/student/ResumeBuilder.jsx";
import SkillGap from "./pages/student/SkillGap.jsx";
import VoiceInterview from "./pages/student/VoiceInterview.jsx";
import Announcements from "./pages/teacher/Announcements.jsx";
import AssignModules from "./pages/teacher/AssignModules.jsx";
import CreateQuestion from "./pages/teacher/CreateQuestion.jsx";
import TeacherDashboard from "./pages/teacher/Dashboard.jsx";
import Engagement from "./pages/teacher/Engagement.jsx";
import ManageQuestions from "./pages/teacher/ManageQuestions.jsx";
import TeacherResources from "./pages/teacher/TeacherResources.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/landing" replace />} />
      <Route path="/landing" element={<Landing />} />
      <Route path="/student-login" element={<Auth role="student" mode="login" />} />
      <Route path="/teacher-login" element={<Auth role="teacher" mode="login" />} />
      <Route path="/student-signup" element={<Auth role="student" mode="signup" />} />
      <Route path="/teacher-signup" element={<Auth role="teacher" mode="signup" />} />
      <Route element={<StudentShell />}>
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/aptitude" element={<Aptitude type="aptitude" title="Aptitude practice" />} />
        <Route path="/technical" element={<Aptitude type="technical" title="Technical MCQs" />} />
        <Route path="/hr" element={<Aptitude type="hr" title="HR practice" />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/voice-interview" element={<VoiceInterview />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/skill-gap" element={<SkillGap />} />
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
        <Route path="/teacher-resources" element={<TeacherResources />} />
      </Route>
    </Routes>
  );
}
