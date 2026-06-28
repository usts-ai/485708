import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { pricingPlans } from "../data/mockData";

const PricingSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tarifs" ref={ref} className="py-20 sm:py-28 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-[#4A90E2] uppercase tracking-widest">
            Tarification transparente
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#355E3B] mt-3 mb-4">
            Un plan pour chaque profil
          </h2>
          <p className="text-[#7D7D7D] max-w-2xl mx-auto text-base sm:text-lg">
            Gratuit pour les vendeurs particuliers. Abonnement flexible pour les agents professionnels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl p-6 sm:p-8 flex flex-col ${
                plan.highlighted
                  ? "bg-gradient-to-br from-[#355E3B] to-[#4A90E2] text-white shadow-2xl shadow-[#4A90E2]/30 scale-100 md:scale-105 z-10"
                  : "bg-white text-[#355E3B] shadow-md hover:shadow-xl border border-[#D2B48C]/20"
              } transition-shadow duration-500`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#D2B48C] text-[#355E3B] text-xs font-bold rounded-full uppercase tracking-wider">
                  Populaire
                </span>
              )}
              <h3 className={`text-xl font-bold mb-1 ${plan.highlighted ? "text-white" : "text-[#355E3B]"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.highlighted ? "text-white/70" : "text-[#7D7D7D]"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl sm:text-5xl font-black">{plan.price}</span>
                <span className={`text-lg ${plan.highlighted ? "text-white/70" : "text-[#7D7D7D]"}`}>
                  &euro;{plan.period}
                </span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 shrink-0 mt-0.5 ${plan.highlighted ? "text-[#D2B48C]" : "text-[#4A90E2]"}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlighted ? "text-white/90" : "text-[#7D7D7D]"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlighted
                    ? "bg-white text-[#355E3B] hover:bg-[#D2B48C]"
                    : "bg-[#355E3B] text-white hover:bg-[#4A90E2]"
                }`}
              >
                Choisir ce plan
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
