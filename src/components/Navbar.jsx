import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between mb-8">

      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <div className="flex items-center bg-slate-100 rounded-xl px-3 py-2">
          <Search size={18} className="text-slate-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2"
          />
        </div>

        <Bell size={22} className="cursor-pointer" />

        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="rounded-full"
          />

          <div>
            <p className="font-semibold">
              Harishma
            </p>

            <p className="text-sm text-slate-500">
              Admin
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}