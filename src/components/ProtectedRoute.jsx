import { Children } from "react";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ Not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Role not allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Doctor not approved
  if (user.role === "doctor" && user.approvalStatus !== "approved") {
    return <Navigate to="/pending" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
