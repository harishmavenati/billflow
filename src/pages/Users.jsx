import DashboardLayout from "../layouts/DashboardLayout";

export default function Users() {
  return (
    <DashboardLayout>

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold">
            Users
          </h1>

          <p className="text-slate-500 mt-2">
            Manage all registered users.
          </p>
        </div>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition">
          + Add User
        </button>

      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-4">Name</th>
              <th className="text-left">Email</th>
              <th className="text-left">Role</th>
              <th className="text-left">Status</th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b hover:bg-slate-50">

              <td className="py-4">Emma Wilson</td>
              <td>emma@gmail.com</td>
              <td>Admin</td>

              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Active
                </span>
              </td>

            </tr>

            <tr className="border-b hover:bg-slate-50">

              <td className="py-4">Alex Brown</td>
              <td>alex@gmail.com</td>
              <td>User</td>

              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Active
                </span>
              </td>

            </tr>

            <tr className="hover:bg-slate-50">

              <td className="py-4">Sophia Lee</td>
              <td>sophia@gmail.com</td>
              <td>Manager</td>

              <td>
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full">
                  Inactive
                </span>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}