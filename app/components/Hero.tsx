"use client";

import { motion, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

/* ===============================
   Animated Counter
================================ */
function AnimatedStat({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString()
  );

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });

    return controls.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
}


function ImageCarousel() {
  const [index, setIndex] = useState(0);

  const images = [
    "/images/human.jpeg",
    "/images/AIDS.jpeg",
    "/images/clm1.jpeg",
    "/images/DRM.jpeg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl">

      {/* Image Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt="Community Work"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ===============================
   HERO SECTION
================================ */
export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* LEFT TEXT COLUMN */}
        <motion.div
          className="lg:col-span-5 space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-red-50 text-red-600 text-sm font-semibold tracking-wide">
            Community Based Initiative
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-snug">
            Together, We Can End{" "}
            <span className="text-red-600">HIV</span> &{" "}
            <span className="text-red-600">TB</span>
          </h1>

          <p className="text-gray-600 text-sm md:text-lg max-w-md">
            Empowering communities through collective action, ensuring
            accessible and equitable healthcare services while promoting
            inclusive governance and socio-economic wellbeing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/donate"
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:bg-red-700 transition transform hover:-translate-y-1"
            >
              Join us
            </Link>

            <Link
              href="/about"
              className="border border-red-600 text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition"
            >
              Learn More
            </Link>
          </div>

          {/* Animated Stats */}
          <div className="mt-10 flex gap-10">
            {[
              { value: 10, label: "Years of Impact" },
              { value: 10000, label: "People Reached", suffix: "+" },
              { value: 100, label: "Communities" },
            ].map(({ value, label, suffix }, i) => (
              <div key={i} className="text-gray-900">
                <p className="text-2xl font-bold">
                  <AnimatedStat value={value} />
                  {suffix || ""}
                </p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT IMAGE CAROUSEL */}
        <motion.div
          className="lg:col-span-7 relative h-[520px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          {/* Background Accent Glow */}
          <div className="absolute -inset-4 bg-gradient-to-br from-red-100 via-transparent to-transparent rounded-3xl blur-2xl" />

          <ImageCarousel />
        </motion.div>

      </div>
    </section>
  );
}