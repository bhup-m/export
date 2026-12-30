import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import { PUBLIC_ONLY } from "../config/deployment";

import MainLayout from "../components/layout/MainLayout";
import HomePage from "../pages/HomePage";

/* Public pages */

const AboutPage = lazy(() => import("../pages/AboutPage"));

const ProductsPage = lazy(() => import("../pages/ProductsPage"));

const ProductDetailsPage = lazy(
  () => import("../pages/ProductDetailsPage")
);

const FarmersPage = lazy(() => import("../pages/FarmersPage"));

const QualityPage = lazy(() => import("../pages/QualityPage"));

const GlobalMarketsPage = lazy(
  () => import("../pages/GlobalMarketsPage")
);

const ContactPage = lazy(() => import("../pages/ContactPage"));

const PrivacyPolicyPage = lazy(
  () => import("../pages/PrivacyPolicyPage")
);

const TermsAndConditionsPage = lazy(
  () => import("../pages/TermsAndConditionsPage")
);

const NotFoundPage = lazy(
  () => import("../pages/NotFoundPage")
);

/* Admin modules — only enabled outside public-only mode */

const AdminAuthProvider = PUBLIC_ONLY
  ? null
  : lazy(() => import("../context/AdminAuthProvider"));

const ProtectedRoute = PUBLIC_ONLY
  ? null
  : lazy(() => import("../components/admin/ProtectedRoute"));

const AdminLayout = PUBLIC_ONLY
  ? null
  : lazy(() => import("../components/admin/AdminLayout"));

const AdminLoginPage = PUBLIC_ONLY
  ? null
  : lazy(() => import("../pages/admin/AdminLoginPage"));

const AdminHomePage = PUBLIC_ONLY
  ? null
  : lazy(() => import("../pages/admin/AdminHomePage"));

const AdminEnquiriesPage = PUBLIC_ONLY
  ? null
  : lazy(() => import("../pages/admin/AdminEnquiriesPage"));

const AdminEnquiryDetailPage = PUBLIC_ONLY
  ? null
  : lazy(() => import("../pages/admin/AdminEnquiryDetailPage"));

/* Loading fallback */

function PageLoading() {
  return (
    <div
      className="flex min-h-[55vh] flex-col items-center justify-center gap-5"
      role="status"
      aria-live="polite"
    >
      <div
        className="h-10 w-10 rounded-full border-2 border-[#C5A052]/25 border-t-[#C5A052] motion-safe:animate-spin"
        aria-hidden="true"
      />

      <span className="text-sm font-medium text-[#102747]">
        Loading...
      </span>
    </div>
  );
}

function LazyPage({ children }) {
  return (
    <Suspense fallback={<PageLoading />}>
      {children}
    </Suspense>
  );
}

/* Application routes */

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        <Route index element={<HomePage />} />

        <Route
          path="about"
          element={<LazyPage><AboutPage /></LazyPage>}
        />

        <Route
          path="farmers"
          element={<LazyPage><FarmersPage /></LazyPage>}
        />

        <Route
          path="quality"
          element={<LazyPage><QualityPage /></LazyPage>}
        />

        <Route
          path="markets"
          element={<LazyPage><GlobalMarketsPage /></LazyPage>}
        />

        <Route
          path="products"
          element={<LazyPage><ProductsPage /></LazyPage>}
        />

        <Route
          path="products/:slug"
          element={
            <LazyPage>
              <ProductDetailsPage />
            </LazyPage>
          }
        />

        <Route
          path="contact"
          element={<LazyPage><ContactPage /></LazyPage>}
        />

        <Route
          path="privacy-policy"
          element={<LazyPage><PrivacyPolicyPage /></LazyPage>}
        />

        <Route
          path="terms-and-conditions"
          element={
            <LazyPage>
              <TermsAndConditionsPage />
            </LazyPage>
          }
        />

        <Route
          path="*"
          element={<LazyPage><NotFoundPage /></LazyPage>}
        />

      </Route>

      {!PUBLIC_ONLY && (
        <Route
          path="/admin"
          element={
            <LazyPage>
              <AdminAuthProvider>
                <Outlet />
              </AdminAuthProvider>
            </LazyPage>
          }
        >
          <Route
            path="login"
            element={<AdminLoginPage />}
          />

          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route
                index
                element={<AdminHomePage />}
              />

              <Route
                path="enquiries"
                element={<AdminEnquiriesPage />}
              />

              <Route
                path="enquiries/:id"
                element={<AdminEnquiryDetailPage />}
              />
            </Route>
          </Route>
        </Route>
      )}
    </Routes>
  );
}