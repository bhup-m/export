import { useState } from "react";

import {
  Navigate,
  Link,
} from "react-router-dom";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  LoaderCircle,
  ArrowLeft,
} from "lucide-react";

import {
  useAdminAuth,
} from "../../context/adminAuthContext";

import "./AdminLoginPage.css";

export default function AdminLoginPage() {
  const {
    status,
    login,
    restoreSession,
    error: sessionError,
  } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setError("");

    try {
      await login(email, password);
    } catch (apiError) {
      setError(
        apiError.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "authenticated") {
    return <Navigate to="/admin" replace />;
  }

  if (status === "loading") {
    return (
      <div className="admin-login-loading">
        <LoaderCircle className="admin-spin" />
        Verifying session...
      </div>
    );
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-brand">
        <div className="admin-login-wordmark">
          SHARANGA
          <span>EXPORTS</span>
        </div>

        <div>
          <h1>Administration Portal</h1>
          <p>
            Manage buyer enquiries and business
            operations securely.
          </p>
        </div>

        <Link to="/" className="admin-back-link">
          <ArrowLeft size={18} />
          Back to website
        </Link>
      </section>

      <section className="admin-login-content">
        <div className="admin-login-card">
          <div className="admin-login-icon">
            <LockKeyhole size={26} />
          </div>

          <h2>Welcome back</h2>

          <p>Sign in to your admin account.</p>

          {status === "unavailable" && (
            <div className="admin-login-error" role="alert">
              <p>{sessionError}</p>

              <button
                type="button"
                onClick={() =>
                  restoreSession().catch(() => {})
                }
              >
                Retry connection
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label htmlFor="admin-email">
              Email address
            </label>

            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
            />

            <label htmlFor="admin-password">
              Password
            </label>

            <div className="admin-password-wrapper">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

              <button
                type="button"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="admin-login-error"
              >
                {error}
              </p>
            )}

            <button
              className="admin-login-submit"
              type="submit"
              disabled={
                submitting || status === "unavailable"
              }
            >
              {submitting ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="admin-spin"
                  />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}