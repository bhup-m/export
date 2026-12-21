
import {
  Routes,
  Route,
} from "react-router-dom";

/* ========================================
   MAIN LAYOUT
======================================== */

import MainLayout from "../components/layout/MainLayout";

/* ========================================
   APPLICATION PAGES
======================================== */

import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import FarmersPage from "../pages/FarmersPage";
import QualityPage from "../pages/QualityPage";
import GlobalMarketsPage from "../pages/GlobalMarketsPage";
import ContactPage from "../pages/ContactPage";

/* ========================================
   LEGAL PAGES
======================================== */

import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import TermsAndConditionsPage from "../pages/TermsAndConditionsPage";

/* ========================================
   ERROR PAGE
======================================== */

import NotFoundPage from "../pages/NotFoundPage";

/* ========================================
   APPLICATION ROUTES
======================================== */

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        {/* Homepage */}

        <Route
          index
          element={<HomePage />}
        />

        {/* Business Pages */}

        <Route
          path="about"
          element={<AboutPage />}
        />

        <Route
          path="products"
          element={<ProductsPage />}
        />

        <Route
          path="products/:slug"
          element={<ProductDetailsPage />}
        />

        <Route
          path="farmers"
          element={<FarmersPage />}
        />

        <Route
          path="quality"
          element={<QualityPage />}
        />

        <Route
          path="markets"
          element={<GlobalMarketsPage />}
        />

        <Route
          path="contact"
          element={<ContactPage />}
        />

        {/* Legal Pages */}

        <Route
          path="privacy-policy"
          element={<PrivacyPolicyPage />}
        />

        <Route
          path="terms-and-conditions"
          element={<TermsAndConditionsPage />}
        />

        {/* Fallback Route */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Route>
    </Routes>
  );
}
