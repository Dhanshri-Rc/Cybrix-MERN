import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation, } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import PublicLayout from "./app/(public)/layout";
import AdminLayout from "./app/(admin)/layout";
import SuperLayout from "./app/(admin)/super-admin/layout";
import SubLayout from "./app/(admin)/sub-admin/layout";
import "./app/globals.css";
import Page0 from "./app/(admin)/sub-admin/approved/page.jsx";
import Page1 from "./app/(admin)/sub-admin/conference-submissions/page.jsx";
import Page2 from "./app/(admin)/sub-admin/inquiries/page.jsx";
import Page3 from "./app/(admin)/sub-admin/journal-submissions/page.jsx";
import Page4 from "./app/(admin)/sub-admin/page.jsx";
import Page5 from "./app/(admin)/sub-admin/settings/page.jsx";
import Page6 from "./app/(admin)/super-admin/cms-pages/page.jsx";
import Page7 from "./app/(admin)/super-admin/conferences/page.jsx";
import Page8 from "./app/(admin)/super-admin/enquiries/page.jsx";
import Page9 from "./app/(admin)/super-admin/internships/page.jsx";
import Page10 from "./app/(admin)/super-admin/journals/page.jsx";
import Page11 from "./app/(admin)/super-admin/page.jsx";
import Page12 from "./app/(admin)/super-admin/settings/page.jsx";
import Page13 from "./app/(admin)/super-admin/sub-admins/page.jsx";
import Page14 from "./app/(admin)/super-admin/submissions/page.jsx";
import Page15 from "./app/(admin)/super-admin/webinars/page.jsx";
import Page16 from "./app/(auth)/login/page.jsx";
import Page17, { metadata as about } from "./app/(public)/about/page.jsx";
import Page18 from "./app/(public)/conference/[id]/page.jsx";
import Page19 from "./app/(public)/conference/about-conference/page.jsx";
import Page20 from "./app/(public)/conference/awards/page.jsx";
import Page21 from "./app/(public)/conference/conference-videos/page.jsx";
import Page22 from "./app/(public)/conference/faq/page.jsx";
import Page23 from "./app/(public)/conference/page.jsx";
import Page24 from "./app/(public)/conference/past-conferences/page.jsx";
import Page25 from "./app/(public)/conference/past-webinars/page.jsx";
import Page26 from "./app/(public)/conference/plan-conference/page.jsx";
import Page27 from "./app/(public)/conference/scientific-gallery/page.jsx";
import Page28 from "./app/(public)/conference/upcoming-conferences/page.jsx";
import Page29 from "./app/(public)/conference/upcoming-webinars/page.jsx";
import Page30, { metadata as contact, } from "./app/(public)/contact-us/page.jsx";
import Page31 from "./app/(public)/internship/page.jsx";
import Page32 from "./app/(public)/ipr-services/copyright/page.jsx";
import Page33 from "./app/(public)/ipr-services/eb1-consultancy/page.jsx";
import Page34 from "./app/(public)/ipr-services/page.jsx";
import Page35 from "./app/(public)/ipr-services/patent/page.jsx";
import Page36 from "./app/(public)/ipr-services/trademark/page.jsx";
import Page37, { metadata as home } from "./app/(public)/page.jsx";
import Page38 from "./app/(public)/privacy-policy/page.jsx";
import Page39 from "./app/(public)/publications/conference-proceedings/page.jsx";
import Page40 from "./app/(public)/publications/digital-library/page.jsx";
import Page41 from "./app/(public)/publications/journal-support/page.jsx";
import Page42 from "./app/(public)/publications/overview/page.jsx";
import Page43 from "./app/(public)/publications/page.jsx";
import Page44 from "./app/(public)/publications/peer-review/page.jsx";
import Page45 from "./app/(public)/research-support/page.jsx";
import Page46 from "./app/(public)/submit-journal/page.jsx";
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
function App() {
    return (<BrowserRouter>
      <Scroll />
      <Routes>
        <Route path="/login" element={<Page16 />}/>
        <Route element={<PublicLayout>
              <Outlet />
            </PublicLayout>}>
          <Route path="/about" element={<Page17 />}/>
          <Route path="/conference/:id" element={<Page18 />}/>
          <Route path="/conference/about-conference" element={<Page19 />}/>
          <Route path="/conference/awards" element={<Page20 />}/>
          <Route path="/conference/conference-videos" element={<Page21 />}/>
          <Route path="/conference/faq" element={<Page22 />}/>
          <Route path="/conference" element={<Page23 />}/>
          <Route path="/conference/past-conferences" element={<Page24 />}/>
          <Route path="/conference/past-webinars" element={<Page25 />}/>
          <Route path="/conference/plan-conference" element={<Page26 />}/>
          <Route path="/conference/scientific-gallery" element={<Page27 />}/>
          <Route path="/conference/upcoming-conferences" element={<Page28 />}/>
          <Route path="/conference/upcoming-webinars" element={<Page29 />}/>
          <Route path="/contact-us" element={<Page30 />}/>
          <Route path="/internship" element={<Page31 />}/>
          <Route path="/ipr-services/copyright" element={<Page32 />}/>
          <Route path="/ipr-services/eb1-consultancy" element={<Page33 />}/>
          <Route path="/ipr-services" element={<Page34 />}/>
          <Route path="/ipr-services/patent" element={<Page35 />}/>
          <Route path="/ipr-services/trademark" element={<Page36 />}/>
          <Route path="/" element={<Page37 />}/>
          <Route path="/privacy-policy" element={<Page38 />}/>
          <Route path="/publications/conference-proceedings" element={<Page39 />}/>
          <Route path="/publications/digital-library" element={<Page40 />}/>
          <Route path="/publications/journal-support" element={<Page41 />}/>
          <Route path="/publications/overview" element={<Page42 />}/>
          <Route path="/publications" element={<Page43 />}/>
          <Route path="/publications/peer-review" element={<Page44 />}/>
          <Route path="/research-support" element={<Page45 />}/>
          <Route path="/submit-journal" element={<Page46 />}/>
        </Route>
        <Route element={<Guard role="super-admin">
              <AdminLayout>
                <SuperLayout>
                  <Outlet />
                </SuperLayout>
              </AdminLayout>
            </Guard>}>
          <Route path="/super-admin/cms-pages" element={<Page6 />}/>
          <Route path="/super-admin/conferences" element={<Page7 />}/>
          <Route path="/super-admin/enquiries" element={<Page8 />}/>
          <Route path="/super-admin/internships" element={<Page9 />}/>
          <Route path="/super-admin/journals" element={<Page10 />}/>
          <Route path="/super-admin" element={<Page11 />}/>
          <Route path="/super-admin/settings" element={<Page12 />}/>
          <Route path="/super-admin/sub-admins" element={<Page13 />}/>
          <Route path="/super-admin/submissions" element={<Page14 />}/>
          <Route path="/super-admin/webinars" element={<Page15 />}/>
        </Route>
        <Route element={<Guard role="sub-admin">
              <AdminLayout>
                <SubLayout>
                  <Outlet />
                </SubLayout>
              </AdminLayout>
            </Guard>}>
          <Route path="/sub-admin/approved" element={<Page0 />}/>
          <Route path="/sub-admin/conference-submissions" element={<Page1 />}/>
          <Route path="/sub-admin/inquiries" element={<Page2 />}/>
          <Route path="/sub-admin/journal-submissions" element={<Page3 />}/>
          <Route path="/sub-admin" element={<Page4 />}/>
          <Route path="/sub-admin/settings" element={<Page5 />}/>
        </Route>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
      <Toaster />
    </BrowserRouter>);
}
createRoot(document.getElementById("root")).render(<App />);
