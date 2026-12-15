import React from "react";
import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation, } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import PublicLayout from "./components/layout/PublicLayout.jsx";
import AdminLayout from "./components/layout/AdminLayout.jsx";
import SuperLayout from "./components/layout/SuperAdminLayout.jsx";
import SubLayout from "./components/layout/SubAdminLayout.jsx";
import SubAdminApproved from "./pages/sub-admin/SubAdminApproved.jsx";
import SubAdminConferenceSubmissions from "./pages/sub-admin/SubAdminConferenceSubmissions.jsx";
import SubAdminInquiries from "./pages/sub-admin/SubAdminInquiries.jsx";
import SubAdminJournalSubmissions from "./pages/sub-admin/SubAdminJournalSubmissions.jsx";
import SubAdminDashboard from "./pages/sub-admin/SubAdminDashboard.jsx";
import SubAdminSettings from "./pages/sub-admin/SubAdminSettings.jsx";
import SuperAdminCmsPages from "./pages/super-admin/SuperAdminCmsPages.jsx";
import SuperAdminConferences from "./pages/super-admin/SuperAdminConferences.jsx";
import SuperAdminEnquiries from "./pages/super-admin/SuperAdminEnquiries.jsx";
import SuperAdminInternships from "./pages/super-admin/SuperAdminInternships.jsx";
import SuperAdminJournals from "./pages/super-admin/SuperAdminJournals.jsx";
import SuperAdminDashboard from "./pages/super-admin/SuperAdminDashboard.jsx";
import SuperAdminSettings from "./pages/super-admin/SuperAdminSettings.jsx";
import SuperAdminSubAdmins from "./pages/super-admin/SuperAdminSubAdmins.jsx";
import SuperAdminSubmissions from "./pages/super-admin/SuperAdminSubmissions.jsx";
import SuperAdminWebinars from "./pages/super-admin/SuperAdminWebinars.jsx";
import Login from "./pages/Login.jsx";
import About, { metadata as about } from "./pages/About.jsx";
import ConferenceDetails from "./pages/conference/ConferenceDetails.jsx";
import AboutConference from "./pages/conference/AboutConference.jsx";
import Awards from "./pages/conference/Awards.jsx";
import ConferenceVideos from "./pages/conference/ConferenceVideos.jsx";
import Faq from "./pages/conference/Faq.jsx";
import Conference from "./pages/Conference.jsx";
import PastConferences from "./pages/conference/PastConferences.jsx";
import PastWebinars from "./pages/conference/PastWebinars.jsx";
import PlanConference from "./pages/conference/PlanConference.jsx";
import ScientificGallery from "./pages/conference/ScientificGallery.jsx";
import UpcomingConferences from "./pages/conference/UpcomingConferences.jsx";
import UpcomingWebinars from "./pages/conference/UpcomingWebinars.jsx";
import ContactUs, { metadata as contact, } from "./pages/ContactUs.jsx";
import Internship from "./pages/Internship.jsx";
import Copyright from "./pages/ipr-services/Copyright.jsx";
import Eb1Consultancy from "./pages/ipr-services/Eb1Consultancy.jsx";
import IprServices from "./pages/IprServices.jsx";
import Patent from "./pages/ipr-services/Patent.jsx";
import Trademark from "./pages/ipr-services/Trademark.jsx";
import Home, { metadata as home } from "./pages/Home.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import ConferenceProceedings from "./pages/publications/ConferenceProceedings.jsx";
import DigitalLibrary from "./pages/publications/DigitalLibrary.jsx";
import JournalSupport from "./pages/publications/JournalSupport.jsx";
import Overview from "./pages/publications/Overview.jsx";
import Publications from "./pages/Publications.jsx";
import PeerReview from "./pages/publications/PeerReview.jsx";
import ResearchSupport from "./pages/ResearchSupport.jsx";
import SubmitJournal from "./pages/SubmitJournal.jsx";
function Guard({ role, children }) {
    return sessionStorage.getItem("cybrixToken") &&
        sessionStorage.getItem("cybrixRole") === role ? (children) : (<Navigate to="/login" replace/>);
}
function Scroll() {
    const { pathname, hash } = useLocation();
    React.useEffect(() => {
        const meta = { "/": home, "/about": about, "/contact-us": contact }[pathname];
        document.title = meta ? meta.title + " | Cybrix" : "Cybrix";
        const description = document.querySelector("meta[name=description]");
        if (description)
            description.setAttribute("content", meta?.description ||
                "The leading platform for academic journal submissions, conference management, and publication support.");
    }, [pathname]);
    React.useEffect(() => {
        const element = hash && document.getElementById(hash.slice(1));
        if (element)
            element.scrollIntoView();
        else
            window.scrollTo(0, 0);
    }, [pathname, hash]);
    return null;
}
export default function App() {
    return (<BrowserRouter>
      <Scroll />
      <Routes>
        <Route path="/login" element={<Login />}/>
        <Route element={<PublicLayout>
              <Outlet />
            </PublicLayout>}>
          <Route path="/about" element={<About />}/>
          <Route path="/conference/:id" element={<ConferenceDetails />}/>
          <Route path="/conference/about-conference" element={<AboutConference />}/>
          <Route path="/conference/awards" element={<Awards />}/>
          <Route path="/conference/conference-videos" element={<ConferenceVideos />}/>
          <Route path="/conference/faq" element={<Faq />}/>
          <Route path="/conference" element={<Conference />}/>
          <Route path="/conference/past-conferences" element={<PastConferences />}/>
          <Route path="/conference/past-webinars" element={<PastWebinars />}/>
          <Route path="/conference/plan-conference" element={<PlanConference />}/>
          <Route path="/conference/scientific-gallery" element={<ScientificGallery />}/>
          <Route path="/conference/upcoming-conferences" element={<UpcomingConferences />}/>
          <Route path="/conference/upcoming-webinars" element={<UpcomingWebinars />}/>
          <Route path="/contact-us" element={<ContactUs />}/>
          <Route path="/internship" element={<Internship />}/>
          <Route path="/ipr-services/copyright" element={<Copyright />}/>
          <Route path="/ipr-services/eb1-consultancy" element={<Eb1Consultancy />}/>
          <Route path="/ipr-services" element={<IprServices />}/>
          <Route path="/ipr-services/patent" element={<Patent />}/>
          <Route path="/ipr-services/trademark" element={<Trademark />}/>
          <Route path="/" element={<Home />}/>
          <Route path="/privacy-policy" element={<PrivacyPolicy />}/>
          <Route path="/publications/conference-proceedings" element={<ConferenceProceedings />}/>
          <Route path="/publications/digital-library" element={<DigitalLibrary />}/>
          <Route path="/publications/journal-support" element={<JournalSupport />}/>
          <Route path="/publications/overview" element={<Overview />}/>
          <Route path="/publications" element={<Publications />}/>
          <Route path="/publications/peer-review" element={<PeerReview />}/>
          <Route path="/research-support" element={<ResearchSupport />}/>
          <Route path="/submit-journal" element={<SubmitJournal />}/>
        </Route>
        <Route element={<Guard role="super-admin">
              <AdminLayout>
                <SuperLayout>
                  <Outlet />
                </SuperLayout>
              </AdminLayout>
            </Guard>}>
          <Route path="/super-admin/cms-pages" element={<SuperAdminCmsPages />}/>
          <Route path="/super-admin/conferences" element={<SuperAdminConferences />}/>
          <Route path="/super-admin/enquiries" element={<SuperAdminEnquiries />}/>
          <Route path="/super-admin/internships" element={<SuperAdminInternships />}/>
          <Route path="/super-admin/journals" element={<SuperAdminJournals />}/>
          <Route path="/super-admin" element={<SuperAdminDashboard />}/>
          <Route path="/super-admin/settings" element={<SuperAdminSettings />}/>
          <Route path="/super-admin/sub-admins" element={<SuperAdminSubAdmins />}/>
          <Route path="/super-admin/submissions" element={<SuperAdminSubmissions />}/>
          <Route path="/super-admin/webinars" element={<SuperAdminWebinars />}/>
        </Route>
        <Route element={<Guard role="sub-admin">
              <AdminLayout>
                <SubLayout>
                  <Outlet />
                </SubLayout>
              </AdminLayout>
            </Guard>}>
          <Route path="/sub-admin/approved" element={<SubAdminApproved />}/>
          <Route path="/sub-admin/conference-submissions" element={<SubAdminConferenceSubmissions />}/>
          <Route path="/sub-admin/inquiries" element={<SubAdminInquiries />}/>
          <Route path="/sub-admin/journal-submissions" element={<SubAdminJournalSubmissions />}/>
          <Route path="/sub-admin" element={<SubAdminDashboard />}/>
          <Route path="/sub-admin/settings" element={<SubAdminSettings />}/>
        </Route>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
      <Toaster />
    </BrowserRouter>);
}

