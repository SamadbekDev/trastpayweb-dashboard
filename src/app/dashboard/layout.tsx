import { ContentProvider } from "@/components/dashboard/ContentProvider";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ContentProvider>
      <DashboardShell>{children}</DashboardShell>
    </ContentProvider>
  );
}
