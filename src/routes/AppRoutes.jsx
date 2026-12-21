
import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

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

    </Routes>
  );
}

export default AppRoutes;
