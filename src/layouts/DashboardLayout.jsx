import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex">

      <Sidebar />

      <main className="flex-1 bg-slate-100 min-h-screen p-8">

        <Navbar />

        {children}

      </main>

    </div>
  );
}