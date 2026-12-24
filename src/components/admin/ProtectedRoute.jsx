import {
  Navigate,
  Outlet,
} from "react-router-dom";

import {
  useAdminAuth,
} from "../../context/adminAuthContext";

export default function ProtectedRoute() {
  const {
    status,
    error,
    restoreSession,
  } = useAdminAuth();

  if (status === "loading") {
    return (
      <div role="status">
        Verifying your session...
      </div>
    );
  }

  if (status === "unavailable") {
    return (
      <div role="alert">
        <p>
          {error ||
            "Authentication service is unavailable."}
        </p>

        <button
          type="button"
          onClick={() =>
            restoreSession().catch(() => {})
          }
        >
          Retry
        </button>
      </div>
    );
  }

  if (status !== "authenticated") {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  return <Outlet />;
}