import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import {
  Users,
  IndianRupee,
  CreditCard,
  FileText,
} from "lucide-react";
export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-slate-800">
        Dashboard
      </h1>

      <p className="text-slate-500 mt-2">
        Welcome back! Here's what's happening today.
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
        <StatCard
  title="Total Users"
  value="1,245"
  color="text-blue-600"
  icon={<Users className="text-blue-600" size={40} />}
/>

<StatCard
  title="Revenue"
  value="₹1,24,500"
  color="text-green-600"
  icon={<IndianRupee className="text-green-600" size={40} />}
/>

<StatCard
  title="Active Plans"
  value="342"
  color="text-purple-600"
  icon={<CreditCard className="text-purple-600" size={40} />}
/>

<StatCard
  title="Pending Invoices"
  value="18"
  color="text-red-500"
  icon={<FileText className="text-red-500" size={40} />}
/>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">

        {/* Recent Invoices */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">
            Recent Invoices
          </h2>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Customer</th>
                <th className="text-left py-3">Plan</th>
                <th className="text-left py-3">Amount</th>
                <th className="text-left py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b hover:bg-slate-50">
                <td className="py-4">Emma Wilson</td>
                <td>Pro</td>
                <td>₹699</td>
                <td className="text-green-600 font-semibold">
                  Paid
                </td>
              </tr>

              <tr className="border-b hover:bg-slate-50">
                <td className="py-4">Alex Brown</td>
                <td>Basic</td>
                <td>₹299</td>
                <td className="text-yellow-500 font-semibold">
                  Pending
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="py-4">Sophia Lee</td>
                <td>Enterprise</td>
                <td>₹1499</td>
                <td className="text-green-600 font-semibold">
                  Paid
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Subscription Overview */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">
            Subscription Overview
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between items-center">
              <span className="font-medium">Free Plan</span>
              <span className="font-bold text-blue-600">
                120 Users
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium">Basic Plan</span>
              <span className="font-bold text-green-600">
                560 Users
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium">Pro Plan</span>
              <span className="font-bold text-purple-600">
                342 Users
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium">Enterprise</span>
              <span className="font-bold text-red-500">
                18 Users
              </span>
            </div>

          </div>
        </div>

      </div>
<div className="mt-10">
  <RevenueChart />
</div>
    </DashboardLayout>
  );
}