"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Rehema Mwauchi",
    role: "Chief Executive Officer (CEO)",
    image: "/images/team/ceo.jpg",
  },
  {
    name: "Olivia June",
    role: "Programs Manager",
    image: "/images/team/programs.jpg",
  },
  {
    name: "Ndaro",
    role: "Finance Manager",
    image: "/images/team/finance-manager.jpg",
  },
  {
    name: "Dan Onyonge",
    role: "Finance Officer",
    image: "/images/team/finance.jpg",
  },
  {
    name: "Aloyce Ogolla",
    role: "M&E Officer – GF TB",
    image: "/images/team/tb.jpg",
  },
  {
    name: "Abida Mupa",
    role: "M&E Officer – GF HIV",
    image: "/images/team/hiv.jpg",
  },
  {
    name: "Ronald Chiro",
    role: "Field Officer",
    image: "/images/team/field.jpg",
  },
  {
    name: "Justin Joka",
    role: "Software Developer",
    image: "/images/team/dev.jpg",
  },
];

export default function TeamPage() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Team
          </h1>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Meet the passionate professionals working together to create
            meaningful impact in communities through health, development,
            and innovation.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >

              {/* Image */}
              <div className="relative h-64 w-full">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {member.name}
                </h3>

                <p className="text-sm text-red-600 mt-1 font-medium">
                  {member.role}
                </p>
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}