import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import DigitalMarketingServices from "./pages/Services/DigitalMarketingServices/DigitalMarketingServices";
import SeoServices from "./pages/Services/SeoServices/SeoServices";
import SeoSubServicePage from "./pages/Services/SeoServices/SeoSubServicePage";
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
            element={
              <Navigate to="/services/search-engine-optimization" replace />
            }
          />
          <Route
            path="services/search-engine-optimization"
            element={<SeoServices />}
          />
          <Route
            path="services/search-engine-optimization/:subSlug"
            element={<SeoSubServicePage />}
          />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
