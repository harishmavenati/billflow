import DashboardLayout from "../layouts/DashboardLayout";

export default function Invoices() {
  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">Invoices</h1>
          <p className="text-slate-500 mt-2">
            View and manage all invoices.
          </p>
        </div>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition">
          + Create Invoice
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-4">Invoice ID</th>
              <th className="text-left">Customer</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Date</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b hover:bg-slate-50">
              <td className="py-4">INV-001</td>
              <td>Emma Wilson</td>
              <td>₹699</td>
              <td>20 Jun 2026</td>
              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Paid
                </span>
              </td>
            </tr>

            <tr className="border-b hover:bg-slate-50">
              <td className="py-4">INV-002</td>
              <td>Alex Brown</td>
              <td>₹299</td>
              <td>15 Jun 2026</td>
              <td>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                  Pending
                </span>
              </td>
            </tr>

            <tr className="hover:bg-slate-50">
              <td className="py-4">INV-003</td>
              <td>Sophia Lee</td>
              <td>₹1499</td>
              <td>10 Jun 2026</td>
              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Paid
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}