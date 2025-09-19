// app/(with-sidebar)/layout.tsx
import Sidebar from "@/app/(with-sidebar)/components/Sidebar";

export default function WithSidebarLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 bg-[#1A1B2F] p-6 overflow-auto">
        {children}
      </main>
    </div>
  );
}
