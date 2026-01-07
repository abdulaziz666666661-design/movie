import React, { useState } from "react";

export default function PricingPlans() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = {
    monthly: [
      {
        name: "Basic Plan",
        description:
          "Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.",
        price: "9.99",
      },
      {
        name: "Standard Plan",
        description:
          "Access to a wider selection of movies and shows, including most new releases and exclusive content",
        price: "12.99",
      },
      {
        name: "Premium Plan",
        description:
          "Access to a widest selection of movies and shows, including all new releases and Offline Viewing",
        price: "14.99",
      },
    ],
    yearly: [
      {
        name: "Basic Plan",
        description:
          "Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.",
        price: "99.99",
      },
      {
        name: "Standard Plan",
        description:
          "Access to a wider selection of movies and shows, including most new releases and exclusive content",
        price: "129.99",
      },
      {
        name: "Premium Plan",
        description:
          "Access to a widest selection of movies and shows, including all new releases and Offline Viewing",
        price: "149.99",
      },
    ],
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white px-8 pt-[150px] pb-16">
      {/* header */}
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row justify-between gap-8 mb-16">
        <h1 className="text-4xl font-bold max-w-[800px] leading-tight">
          Choose the plan that's right for you
        </h1>

        {/* toggle */}
        <div className="flex bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-1 w-max">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-8 py-3 rounded-md font-semibold transition
              ${
                billingCycle === "monthly"
                  ? "bg-red-600 text-white hover:cursor-pointer"
                  : "text-gray-400 hover:text-white hover:cursor-pointer"
              }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`px-8 py-3 rounded-md font-semibold transition
              ${
                billingCycle === "yearly"
                  ? "bg-red-600 text-white hover:cursor-pointer"
                  : "text-gray-400 hover:text-white hover:cursor-pointer"
              }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* plans */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {plans[billingCycle].map((plan, index) => (
          <div
            key={index}
            className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-8 flex flex-col transition hover:border-red-600 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(220,38,38,0.2)]"
          >
            {/* plan info */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
              <p className="text-gray-400 leading-relaxed text-sm">
                {plan.description}
              </p>
            </div>

            {/* price */}
            <div className="flex items-end gap-1 mb-8">
              <span className="text-4xl font-bold">${plan.price}</span>
              <span className="text-gray-500 text-lg">
                /{billingCycle === "monthly" ? "month" : "year"}
              </span>
            </div>

            {/* actions */}
            <div className="mt-auto flex flex-col sm:flex-row gap-4">
              <button className="flex-1 py-3 rounded-lg border-2 border-[#333] font-semibold hover:bg-[#1a1a1a] transition hover:cursor-pointer">
                Start Free Trial
              </button>
              <button className="flex-1 py-3 rounded-lg bg-red-600 font-semibold hover:bg-red-700 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(220,38,38,0.4)] transition hover:cursor-pointer">
                Choose Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}