import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Inscription gratuite",
    description: "Creez votre compte vendeur ou agent en quelques clics. Verification des agents professionnels incluse.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: "from-[#4A90E2] to-[#4A90E2]/70",
  },
  {
    number: "02",
    title: "Depot d annonce",
    description: "Publiez votre bien sans engagement de mandat. Photos, description et localisation en quelques minutes.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
      </svg>
    ),
    color: "from-[#355E3B] to-[#355E3B]/70",
  },
  {
    number: "03",
    title: "Mise en relation",
    description: "Les agents abonnes decouvrent votre annonce exclusive et vous contactent via la messagerie integree.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    color: "from-[#D2B48C] to-[#D2B48C]/70",
  },
  {
    number: "04",
    title: "Vente conclue",
    description: "Organisez les visites, echangez les documents et finalisez la transaction en toute transparence.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "from-[#7D7D7D] to-[#7D7D7D]/70",
  },
];

const HowItWorks: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="fonctionnement" ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#4A90E2]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D2B48C]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-[#4A90E2] uppercase tracking-widest">
            Simple et efficace
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#355E3B] mt-3 mb-4">
            Comment ca marche ?
          </h2>
          <p className="text-[#7D7D7D] max-w-2xl mx-auto text-base sm:text-lg">
            De l inscription a la vente, un parcours fluide pour vendeurs particuliers et agents professionnels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#D2B48C]/50 to-transparent z-0" />
              )}
              <div className="relative z-10 bg-[#F5F5F5] rounded-2xl p-6 sm:p-8 h-full hover:bg-white hover:shadow-xl hover:shadow-[#355E3B]/5 transition-all duration-500 border border-transparent hover:border-[#D2B48C]/30">
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}
                  >
                    {step.icon}
                  </motion.div>
                  <span className="text-4xl font-black text-[#D2B48C]/30 group-hover:text-[#D2B48C]/60 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#355E3B] mb-3 group-hover:text-[#4A90E2] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[#7D7D7D] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="relative rounded-2xl overflow-hidden group h-64 sm:h-72">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
              alt="Espace vendeur"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/90 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Espace Vendeur</h3>
              <p className="text-white/80 text-sm sm:text-base">
                Publiez gratuitement, gerez vos annonces et echangez avec les agents via la messagerie integree.
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden group h-64 sm:h-72">
            <img
              src="https://images.unsplash.com/photo-1560520653-9a0d9c016263?w=800&q=80"
              alt="Espace agent"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A90E2]/90 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Espace Agent</h3>
              <p className="text-white/80 text-sm sm:text-base">
                Acces freemium et pro aux annonces exclusives, vitrine agent et generation automatique de documents.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
