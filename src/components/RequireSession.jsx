import { Navigate } from "react-router-dom";
import { readSession } from "../lib/session.js";

export default function RequireSession({ role, children }) {
  const session = readSession();
  if (!session || session.role !== role) {
    return <Navigate to={role === "teacher" ? "/teacher-login" : "/student-login"} replace />;
  }
  return children;
}
