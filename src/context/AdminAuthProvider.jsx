import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { AdminAuthContext } from "./adminAuthContext";

import {
  loginAdmin,
  logoutAdmin,
  refreshAdminSession,
} from "../services/authService";

import {
  apiRequest,
  ApiError,
} from "../services/apiClient";

export default function AdminAuthProvider({
  children,
}) {
  const sessionRef = useRef(null);
  const refreshTaskRef = useRef(null);
  const loggingOutRef = useRef(false);

  const [state, setState] = useState({
    status: "loading",
    admin: null,
    error: "",
  });

  const updateSession = useCallback((session) => {
    sessionRef.current = session;

    setState({
      status: session
        ? "authenticated"
        : "anonymous",
      admin: session?.admin || null,
      error: "",
    });
  }, []);

  const restoreSession = useCallback(() => {
    if (loggingOutRef.current) {
      return Promise.reject(
        new ApiError("Logout in progress.", 401)
      );
    }

    if (!refreshTaskRef.current) {
      refreshTaskRef.current =
        refreshAdminSession()
          .then((session) => {
            if (!loggingOutRef.current) {
              updateSession(session);
            }

            return session;
          })
          .catch((error) => {
            if (!loggingOutRef.current) {
              if (error.status === 401) {
                updateSession(null);
              } else {
                setState((previous) => ({
                  ...previous,

                  status: sessionRef.current
                    ? "authenticated"
                    : "unavailable",

                  error: error.message,
                }));
              }
            }

            throw error;
          })
          .finally(() => {
            refreshTaskRef.current = null;
          });
    }

    return refreshTaskRef.current;
  }, [updateSession]);

  useEffect(() => {
    restoreSession().catch(() => {
      // Authentication state is handled above.
    });
  }, [restoreSession]);

  const login = async (email, password) => {
    const session = await loginAdmin(
      email,
      password
    );

    updateSession(session);

    return session.admin;
  };

  const logout = async () => {
    loggingOutRef.current = true;

    try {
      if (refreshTaskRef.current) {
        await refreshTaskRef.current.catch(
          () => {}
        );
      }

      await logoutAdmin();

      updateSession(null);
    } finally {
      loggingOutRef.current = false;
    }
  };

  const request = useCallback(
    async (endpoint, options = {}) => {
      const currentToken =
        sessionRef.current?.accessToken;

      if (
        !currentToken ||
        loggingOutRef.current
      ) {
        throw new ApiError(
          "Authentication required.",
          401
        );
      }

      try {
        return await apiRequest(endpoint, {
          ...options,
          accessToken: currentToken,
        });
      } catch (error) {
        if (
          !(error instanceof ApiError) ||
          error.status !== 401
        ) {
          throw error;
        }

        if (
          !sessionRef.current ||
          loggingOutRef.current
        ) {
          throw error;
        }

        const latestToken =
          sessionRef.current.accessToken;

        const refreshedToken =
          latestToken !== currentToken
            ? latestToken
            : (await restoreSession()).accessToken;

        return apiRequest(endpoint, {
          ...options,
          accessToken: refreshedToken,
        });
      }
    },
    [restoreSession]
  );

  return (
    <AdminAuthContext.Provider
      value={{
        ...state,
        isAuthenticated:
          state.status === "authenticated",
        login,
        logout,
        request,
        restoreSession,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}