// Update the import path if necessary, for example:
import Navbar from "../../components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen grid grid-rows-[56px_1fr]">
      <Navbar />
      <div className="grid grid-cols-[240px_1fr]">
        <Sidebar />
        <main className="p-4 overflow-y-auto bg-black/5 dark:bg-white/5">{children}</main>
      </div>
    </div>
  );
}
