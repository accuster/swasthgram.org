import { BrowserRouter, Routes, Route } from "react-router-dom";
import SwasthgramHome from "./Pages/Home";
import SwasthManthan from "./Pages/SwasthManthan";
import Shudhvayu from "./Pages/Shudhvayu";
import Saksham from "./Pages/Saksham";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import TermsOfService from "./Pages/TermsOfService";
import FAQs from "./Pages/FAQs";
import RefundPolicy from "./Pages/RefundPolicy";
import ThankYouPage from "./Pages/ThankYou";
import NewsletterThankYouPage from "./Pages/NewsletterThankYou";
import DownloadPage from "./Pages/Download";
import AboutPage from "./Pages/AboutUs";
import CredentialsPage from "./Pages/Credentials";
import DonatePage from "./Pages/DonatePage";
import ShudhvayuMovement from "./Pages/ShudhvayuMovement";
import SocialPage from "./Pages/Social";
import PartnerPage from "./Pages/Partner";
import EventsPage from "./Pages/Events";
import GalaPage from "./Pages/Gala";
import BrandPage from "./Pages/Brand";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                       element={<SwasthgramHome />} />
        <Route path="/about"                  element={<AboutPage />} />
        <Route path="/programs/swasthmanthan" element={<SwasthManthan />} />
        <Route path="/programs/shudhvayu"     element={<Shudhvayu />} />
        <Route path="/programs/saksham"       element={<Saksham />} />
        <Route path="/privacy-policy"         element={<PrivacyPolicy />} />
        <Route path="/terms-of-service"       element={<TermsOfService />} />
        <Route path="/refund-policy"          element={<RefundPolicy />} />
        <Route path="/faqs"                   element={<FAQs />} />
        <Route path="/thank-you"              element={<ThankYouPage />} />
        <Route path="/newsletter-confirmed"   element={<NewsletterThankYouPage />} />
        <Route path="/download"               element={<DownloadPage />} />
        <Route path="/credentials"            element={<CredentialsPage />} />
        <Route path="/social"                 element={<SocialPage />} />
        <Route path="/donate"                 element={<DonatePage />} />
        <Route path="/donate/shudhvayu"       element={<ShudhvayuMovement />} />
        <Route path="/support/shudhvayu"      element={<ShudhvayuMovement />} />
        <Route path="/partner-with-us"        element={<PartnerPage />} />
        <Route path="/events"                 element={<EventsPage />} />
        <Route path="/events/gala26"          element={<GalaPage />} />
        <Route path="/brand-kit"              element={<BrandPage />} />
        <Route path="*"                       element={<SwasthgramHome />} />
      </Routes>
    </BrowserRouter>
  );
}