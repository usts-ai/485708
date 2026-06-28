import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { properties } from "../data/mockData";

const PropertyShowcase: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("Tous");
  const filters = ["Tous", "Maison", "Appartement", "Villa", "Exclusif"];

  const filtered =
    activeFilter === "Tous"
      ? properties
      : activeFilter === "Exclusif"
      ? properties.filter((p) => p.exclusive)
      : properties.filter((p) => p.type === activeFilter);

  return (
    <section id="annonces" ref={ref} className="py-20 sm:py-28 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-[#4A90E2] uppercase tracking-widest">
            Annonces exclusives
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#355E3B] mt-3 mb-4">
            Biens selectionnes pour vous
          </h2>
          <p className="text-[#7D7D7D] max-w-2xl mx-auto text-base sm:text-lg">
            Decouvrez des proprietes uniques publiees directement par des particuliers, accessibles uniquement aux agents abonnes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white shadow-lg shadow-[#4A90E2]/30"
                  : "bg-white text-[#7D7D7D] hover:bg-[#D2B48C]/20 hover:text-[#355E3B] border border-[#D2B48C]/30"
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((property, index) => (
              <motion.article
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#355E3B]/10 transition-shadow duration-500"
              >
                <div className="relative h-52 sm:h-56 overflow-hidden">
                  <motion.img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {property.exclusive && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-[#355E3B] text-white text-xs font-semibold rounded-full">
                      Exclusif
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-[#355E3B] text-xs font-semibold rounded-full">
                    {property.type}
                  </span>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <button className="w-full py-2.5 bg-white/95 backdrop-blur-sm text-[#355E3B] font-semibold text-sm rounded-xl hover:bg-[#4A90E2] hover:text-white transition-colors">
                      Voir le detail
                    </button>
                  </motion.div>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-[#355E3B] group-hover:text-[#4A90E2] transition-colors line-clamp-1">
                      {property.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#7D7D7D] flex items-center gap-1 mb-3">
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {property.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl sm:text-2xl font-bold text-[#4A90E2]">
                      {property.price} &euro;
                    </span>
                    <div className="flex items-center gap-3 text-sm text-[#7D7D7D]">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        </svg>
                        {property.surface} m&sup2;
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        {property.rooms} p.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 border-2 border-[#355E3B] text-[#355E3B] font-semibold rounded-xl hover:bg-[#355E3B] hover:text-white transition-colors"
          >
            Voir toutes les annonces
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PropertyShowcase;
