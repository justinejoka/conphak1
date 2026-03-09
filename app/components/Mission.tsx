'use client';

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Eye, Target, HeartPulse } from "lucide-react";

export default function Mission() {
  const cards = [
    {
      title: "Our Vision",
      text: "A thriving, empowered society with equitable opportunities for all.",
      icon: <Eye className="w-12 h-12 text-red-600 mb-4" />,
    },
    {
      title: "Our Mission",
      text: "To empower communities through collective action, ensuring accessible and equitable healthcare services while promoting inclusive governance and socio-economic wellbeing.",
      icon: <Target className="w-12 h-12 text-red-600 mb-4" />,
    },
    {
      title: "Our Goal",
      text: "To enable communities to achieve improved health, social justice, and sustainable socio-economic wellbeing.",
      icon: <HeartPulse className="w-12 h-12 text-red-600 mb-4" />,
    },
  ];

  return (
    <section className="relative bg-gray-50 py-16 px-6 lg:px-20 overflow-hidden">
      {/* Background */}
      

      <h2 className="text-sm font-semibold text-red-600 mb-6 text-center">
        Our Core Principles
        <span className="block w-8 h-0.5 bg-red-600 mt-2 mx-auto"></span>
      </h2>


      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto relative z-10">
        {cards.map(({ title, text, icon }, i) => {
          // Motion values for tilt effect
          const x = useMotionValue(0);
          const y = useMotionValue(0);
          const rotateX = useTransform(y, [-50, 50], [15, -15]);
          const rotateY = useTransform(x, [-50, 50], [-15, 15]);

          return (
            <motion.div
              key={title}
              className="group relative bg-white rounded-2xl shadow-lg border border-gray-200 p-8 flex flex-col items-center text-center cursor-pointer transition-transform duration-300 hover:shadow-2xl"
              style={{ rotateX, rotateY, perspective: 1000 }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - rect.left - rect.width / 2);
                y.set(e.clientY - rect.top - rect.height / 2);
              }}
              onMouseLeave={() => {
                x.set(0);
                y.set(0);
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
                className="mb-4"
              >
                {icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {title}
              </h3>

              {/* Text */}
              <p className="text-gray-700 text-base leading-relaxed">{text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
