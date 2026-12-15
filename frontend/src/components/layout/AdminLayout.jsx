import { SidebarProvider } from "@/components/ui/sidebar";
export default function AdminLayout({ children, }) {
    return (<SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">{children}</div>
    </SidebarProvider>);
}
