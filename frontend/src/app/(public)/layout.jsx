// src/app/(public)/layout.jsx
import Footer from "@/components/layout/footer";
import UserHeader from "@/components/layout/user-header";
import WhatsappFab from "@/components/layout/whatsapp-fab";
export default function PublicLayout({ children, }) {
    return (<div className="flex min-h-screen flex-col">
      <UserHeader />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsappFab />
    </div>);
}
