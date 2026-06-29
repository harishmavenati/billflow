import DashboardLayout from "../layouts/DashboardLayout";

export default function Profile() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold">Profile</h1>

      <p className="text-slate-500 mt-2">
        Manage your account information.
      </p>

      <div className="bg-white rounded-2xl shadow-md p-8 mt-10 max-w-3xl">

        <div className="flex items-center gap-6">

          <img
            src="https://i.pravatar.cc/120"
            alt="Profile"
            className="rounded-full w-28 h-28"
          />

          <div>
            <h2 className="text-3xl font-bold">
              Harishma
            </h2>

            <p className="text-slate-500">
              harishma@gmail.com
            </p>

            <span className="inline-block mt-3 bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
              Admin
            </span>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div>
            <p className="text-slate-500">Company</p>
            <h3 className="font-semibold">
              BillFlow Technologies
            </h3>
          </div>

          <div>
            <p className="text-slate-500">Phone</p>
            <h3 className="font-semibold">
              +91 98765 43210
            </h3>
          </div>

          <div>
            <p className="text-slate-500">Location</p>
            <h3 className="font-semibold">
              Chennai, India
            </h3>
          </div>

          <div>
            <p className="text-slate-500">Member Since</p>
            <h3 className="font-semibold">
              January 2026
            </h3>
          </div>

        </div>

        <button className="mt-10 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
          Edit Profile
        </button>

      </div>
    </DashboardLayout>
  );
}