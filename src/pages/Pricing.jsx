import DashboardLayout from "../layouts/DashboardLayout";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      description: "Perfect for beginners",
      features: [
        "1 User",
        "Basic Dashboard",
        "Community Support",
      ],
      button: "Get Started",
      color: "border-slate-300",
    },
    {
      name: "Basic",
      price: "₹299/mo",
      description: "For small businesses",
      features: [
        "10 Users",
        "Billing",
        "Reports",
      ],
      button: "Choose Plan",
      color: "border-blue-500",
    },
    {
      name: "Pro",
      price: "₹699/mo",
      description: "Most Popular",
      features: [
        "Unlimited Users",
        "Analytics",
        "Priority Support",
      ],
      button: "Upgrade",
      color: "border-purple-500",
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Large organizations",
      features: [
        "Unlimited Everything",
        "Dedicated Manager",
        "24/7 Support",
      ],
      button: "Contact Sales",
      color: "border-green-500",
    },
  ];

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold">
        Pricing Plans
      </h1>

      <p className="text-slate-500 mt-2">
        Choose the plan that fits your business.
      </p>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-10">

        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`bg-white rounded-2xl shadow-md border-2 ${plan.color} p-6 hover:shadow-xl transition`}
          >
            <h2 className="text-2xl font-bold">
              {plan.name}
            </h2>

            <p className="text-slate-500 mt-2">
              {plan.description}
            </p>

            <h3 className="text-4xl font-bold mt-6">
              {plan.price}
            </h3>

            <ul className="space-y-3 mt-6">
              {plan.features.map((feature) => (
                <li key={feature}>✔ {feature}</li>
              ))}
            </ul>

            <button className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
              {plan.button}
            </button>
          </div>
        ))}

      </div>
    </DashboardLayout>
  );
}