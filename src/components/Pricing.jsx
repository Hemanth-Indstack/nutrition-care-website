import React, { useState } from "react";
import { motion } from "framer-motion";
import { stagger, flipCard } from "../animations/variants";

const plans = [
  {
    title: "Basic",
    price: "₹999",
    desc: "Perfect to get started with healthy eating.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    features: ["Basic meal plan", "Weekly guidance", "Email support"],
  },
  {
    title: "Standard",
    price: "₹1,999",
    desc: "Most popular plan for consistent results.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    features: [
      "Personalized meal plan",
      "Weekly progress tracking",
      "Expert consultation",
    ],
    highlight: true,
  },
  {
    title: "Premium",
    price: "₹3,999",
    desc: "Complete nutrition and lifestyle coaching.",
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759",
    features: [
      "Advanced nutrition plan",
      "1-on-1 coaching",
      "Priority support",
    ],
  },
];

export default function Pricing() {
  const [selected, setSelected] = useState("Standard"); // default selected

  return (
    <section id="pricing" className="py-28 bg-white">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* SECTION HEADING */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Pricing Plans
          </h2>
          <p className="text-gray-600">
            Choose a plan that fits your lifestyle and goals.
          </p>
        </div>

        {/* PRICING CARDS */}
        <div className="grid md:grid-cols-3 gap-12 perspective-[1200px]">
          {plans.map((plan, i) => {
            const isSelected = selected === plan.title;

            return (
              <motion.div
                key={i}
                variants={flipCard}
                onClick={() => setSelected(plan.title)}
                className={`
                  cursor-pointer
                  bg-[#f5f7f4]
                  rounded-2xl
                  overflow-hidden
                  transition
                  transform-style-preserve-3d
                  hover:shadow-2xl
                  ${
                    isSelected
                      ? "ring-2 ring-[#6f8763] scale-[1.04]"
                      : "ring-1 ring-transparent"
                  }
                `}
              >
                {/* IMAGE */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={plan.image}
                    alt={plan.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-8 text-center">
                  {plan.highlight && (
                    <span className="inline-block mb-3 text-xs font-semibold text-white bg-[#6f8763] px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}

                  <h3 className="text-xl font-semibold mb-2">
                    {plan.title}
                  </h3>

                  <p className="text-4xl font-bold text-[#6f8763] mb-4">
                    {plan.price}
                  </p>

                  <p className="text-gray-600 text-sm mb-6">
                    {plan.desc}
                  </p>

                  {/* FEATURES */}
                  <ul className="text-sm text-gray-600 space-y-2 mb-8">
                    {plan.features.map((f, idx) => (
                      <li key={idx}>✓ {f}</li>
                    ))}
                  </ul>

                  <button
                    className={`
                      px-8 py-3 rounded-full font-semibold transition
                      ${
                        isSelected
                          ? "bg-[#6f8763] text-white"
                          : "bg-white text-[#6f8763] border border-[#6f8763]"
                      }
                    `}
                  >
                    {isSelected ? "Selected" : "Choose Plan"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
