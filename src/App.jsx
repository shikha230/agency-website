import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import DigitalMarketingServices from "./pages/Services/DigitalMarketingServices/DigitalMarketingServices";
import LocalSEO from "./pages/Services/SeoServices/LocalSEO/LocalSEO.jsx";
import NationalSEO from "./pages/Services/SeoServices/NationalSEO/herosection.jsx";
import ServiceDetailPage from "./pages/Services/ServiceDetailPage";
import SiteLayout from "./layouts/SiteLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route
            path="services"
            element={<Navigate to="/services/digital-marketing" replace />}
          />
          <Route
            path="services/digital-marketing"
            element={<DigitalMarketingServices />}
          />
          <Route
            path="services/seo-services"
            element={<Navigate to="/services/seo-services/local-seo" replace />}
          />
          <Route
            path="services/search-engine-optimization"
            element={<Navigate to="/services/seo-services/local-seo" replace />}
          />
          <Route
            path="services/seo-services/local-seo"
            element={<LocalSEO />}
          />
          <Route
            path="services/seo-services/national-seo"
            element={<NationalSEO />}
          />
          <Route
            path="services/search-engine-optimization/local-seo"
            element={<Navigate to="/services/seo-services/local-seo" replace />}
          />
          <Route
            path="services/search-engine-optimization/national-seo"
            element={<Navigate to="/services/seo-services/national-seo" replace />}
          />
          <Route
            path="services/search-engine-optimization/:subSlug"
            element={<Navigate to="/services/seo-services/local-seo" replace />}
          />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
