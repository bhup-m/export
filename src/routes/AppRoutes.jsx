
import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import { Outlet } from "react-router-dom";
import AdminAuthProvider from "../context/AdminAuthProvider";
import ProtectedRoute from "../components/admin/ProtectedRoute";
import AdminLoginPage from "../pages/admin/AdminLoginPage";
import AdminHomePage from "../pages/admin/AdminHomePage";
import AdminLayout from "../components/admin/AdminLayout";

import AdminEnquiriesPage from "../pages/admin/AdminEnquiriesPage";

/* Main Website Pages */

import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import FarmersPage from "../pages/FarmersPage";
import QualityPage from "../pages/QualityPage";
import GlobalMarketsPage from "../pages/GlobalMarketsPage";
import ContactPage from "../pages/ContactPage";

/* Legal Pages */

import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import TermsAndConditionsPage from "../pages/TermsAndConditionsPage";

/* Error Page */

import NotFoundPage from "../pages/NotFoundPage";
import AdminEnquiryDetailPage from "../pages/admin/AdminEnquiryDetailPage";


function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>

        {/* Homepage */}

        <Route index element={<HomePage />} />


        {/* Company Pages */}

        <Route path="about" element={<AboutPage />} />

        <Route path="farmers" element={<FarmersPage />} />

        <Route path="quality" element={<QualityPage />} />

        <Route path="markets" element={<GlobalMarketsPage />} />


        {/* Product Pages */}

        <Route path="products" element={<ProductsPage />} />

        <Route
          path="products/:slug"
          element={<ProductDetailsPage />}
        />


        {/* Contact Page */}

        <Route path="contact" element={<ContactPage />} />


        {/* Legal Pages */}

        <Route
          path="privacy-policy"
          element={<PrivacyPolicyPage />}
        />

        <Route
          path="terms-and-conditions"
          element={<TermsAndConditionsPage />}
        />


        {/* Global 404 Fallback */}

        <Route path="*" element={<NotFoundPage />} />

      </Route>
      <Route
        path="/admin"
        element={
          <AdminAuthProvider>
            <Outlet />
          </AdminAuthProvider>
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
          </Route>
          <Route
            path="enquiries/:id"
            element={<AdminEnquiryDetailPage />}
          />
        </Route>
      </Route>

    </Routes>
  );
}

export default AppRoutes;
