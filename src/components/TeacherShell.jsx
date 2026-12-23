import AppShell from "./AppShell.jsx";

const links = [
  ["/teacher-dashboard", "Home", "home"],
  ["/create-question", "Create", "create"],
  ["/manage-questions", "Manage", "manage"],
  ["/assign-modules", "Assign", "assign"],
  ["/announcements", "Announcements", "announce"],
  ["/engagement", "Engagement", "engagement"],
  ["/teacher-soft-skills", "Soft skills", "soft"],
  ["/teacher-resources", "Resources", "resources"],
];

export default function TeacherShell() {
  return (
    <AppShell
      role="teacher"
      links={links}
      home="/teacher-dashboard"
      loginPath="/teacher-login"
      label="Teacher"
    />
  );
}
