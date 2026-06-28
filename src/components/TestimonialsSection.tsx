import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { testimonials } from "../data/mockData";

const TestimonialsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D2B48C]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-[#4A90E2] uppercase tracking-widest">
            Temoignages
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#355E3B] mt-3 mb-4">
            Ils nous font confiance
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-[#F5F5F5] rounded-3xl p-8 sm:p-12 text-center relative"
            >
              <svg className="w-10 h-10 text-[#D2B48C] mx-auto mb-6 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-lg sm:text-xl text-[#7D7D7D] leading-relaxed mb-8 italic">
                &laquo; {testimonials[active].quote} &raquo;
              </p>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[active].avatar}
                  alt={testimonials[active].name}
                  className="w-14 h-14 rounded-full object-cover ring-4 ring-[#D2B48C]/30"
                />
                <div className="text-left">
                  <div className="font-bold text-[#355E3B]">{testimonials[active].name}</div>
                  <div className="text-sm text-[#4A90E2]">{testimonials[active].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.2 }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  active === i ? "bg-[#4A90E2] w-8" : "bg-[#D2B48C]/40 hover:bg-[#D2B48C]"
                }`}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -4 }}
              onClick={() => setActive(i)}
              className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 ${
                active === i
                  ? "border-[#4A90E2] bg-[#4A90E2]/5"
                  : "border-[#D2B48C]/20 hover:border-[#D2B48C]/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-sm text-[#355E3B]">{t.name}</div>
                  <div className="text-xs text-[#7D7D7D]">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
