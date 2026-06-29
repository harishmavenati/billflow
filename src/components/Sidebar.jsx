import {
  LayoutDashboard,
  Users,
  CreditCard,
  BadgeDollarSign,
  Receipt,
  User,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-xl transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "hover:bg-slate-800 text-slate-300"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-6">

      <h1 className="text-white text-2xl font-bold mb-10">
        💳 BillFlow
      </h1>

      <nav className="space-y-3">

        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/users" className={linkClass}>
          <Users size={20} />
          Users
        </NavLink>

        <NavLink to="/billing" className={linkClass}>
          <CreditCard size={20} />
          Billing
        </NavLink>

        <NavLink to="/pricing" className={linkClass}>
          <BadgeDollarSign size={20} />
          Pricing
        </NavLink>

        <NavLink to="/invoices" className={linkClass}>
          <Receipt size={20} />
          Invoices
        </NavLink>

        <NavLink to="/profile" className={linkClass}>
          <User size={20} />
          Profile
        </NavLink>

      </nav>
    </aside>
  );
}