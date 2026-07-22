import { ContentProvider } from "@/modules/content";
import { DashboardShell } from "@/modules/shell";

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
