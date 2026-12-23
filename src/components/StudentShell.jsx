import AppShell from "./AppShell.jsx";

const links = [
  ["/student-dashboard", "Home", "home"],
  ["/aptitude", "Aptitude", "aptitude"],
  ["/technical", "Technical", "technical"],
  ["/hr", "HR", "hr"],
  ["/coding", "Coding", "coding"],
  ["/interview", "Interview", "voice"],
  ["/resume-builder", "Resume", "resume"],
  ["/skill-gap", "Skill gap", "skill"],
  ["/soft-skills", "Soft skills", "soft"],
  ["/results", "Results", "engagement"],
  ["/resources", "Guides", "guides"],
  ["/bookmarks", "Bookmarks", "bookmark"],
  ["/assigned", "Assigned", "assigned"],
];

export default function StudentShell() {
  return (
    <AppShell
      role="student"
      links={links}
      home="/student-dashboard"
      loginPath="/student-login"
      label="Student"
    />
  );
}
