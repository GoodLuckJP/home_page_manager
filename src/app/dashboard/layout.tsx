import DashboardBreadcrumb from "@/components/DashboardBreadcrumb";
import Header from "@/components/Header";
import ReduxProvider from "@/components/ReduxProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReduxProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <DashboardBreadcrumb />
        <main>{children}</main>
      </div>
    </ReduxProvider>
  );
}
