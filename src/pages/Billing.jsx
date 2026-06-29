import DashboardLayout from "../layouts/DashboardLayout";

export default function Billing() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold">
        Billing
      </h1>

      <p className="text-slate-500 mt-2">
        Manage your subscription and payment information.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">
            Current Plan
          </h2>

          <p className="text-lg">
            <strong>Plan:</strong> Pro
          </p>

          <p className="mt-3">
            <strong>Status:</strong>
            <span className="text-green-600 font-semibold ml-2">
              Active
            </span>
          </p>

          <p className="mt-3">
            <strong>Renewal Date:</strong> 20 July 2026
          </p>

          <button className="mt-8 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition">
            Upgrade Plan
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">
            Payment Method
          </h2>

          <p>
            💳 Visa ending in 4589
          </p>

          <p className="mt-3">
            Card Holder: Harishma
          </p>

          <button className="mt-8 bg-slate-800 text-white px-5 py-3 rounded-xl hover:bg-slate-900 transition">
            Change Payment Method
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}