'use client';

import Image from "next/image";
import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string[];
  image: string;
}

export default function ProjectsPage() {

  const projects: Project[] = [
    {
      title: "HIV Retention to Care",
      image: "/images/CLM.jpeg",
      description: [
        "This project ensures that people living with HIV remain consistently engaged in treatment and care services. Retention in care is essential for maintaining viral suppression and improving quality of life.",
        "Through treatment literacy education, clients are supported to better understand their medication, clinic visits, and the importance of adherence.",
        "Our outreach teams conduct defaulter tracing, identifying individuals who miss appointments and linking them back to care through community-based follow-ups."
      ]
    },
    {
      title: "Awareness Drive",
      image: "/images/human.jpeg",
      description: [
        "The Awareness Drive project focuses on strengthening community knowledge about HIV, tuberculosis, and overall health.",
        "Through structured community dialogues, forums, and awareness campaigns, the project creates safe spaces where individuals can openly discuss health challenges.",
        "We work closely with local leaders, youth groups, and community networks to reduce stigma and encourage early testing and treatment."
      ]
    },
    {
      title: "PMTCT – Prevention of Mother-to-Child Transmission",
      image: "/images/AIDS.jpeg",
      description: [
        "This project works to eliminate the transmission of HIV from mothers to their children during pregnancy, childbirth, or breastfeeding.",
        "We support pregnant women with early HIV testing, treatment adherence counseling, and consistent clinical monitoring.",
        "Community follow-ups ensure both mother and infant remain engaged in care and receive the services required to remain healthy."
      ]
    },
    {
      title: "Capacity Building & Service Delivery",
      image: "/images/clm1.jpeg",
      description: [
        "Capacity building initiatives strengthen the ability of communities to manage and support their own health programs.",
        "We train peer educators, community health promoters, and local leaders to deliver accurate health information and support vulnerable populations.",
        "Community art groups and peer-led support initiatives are used to raise awareness and promote sustainable development."
      ]
    },
    {
      title: "Community System Strengthening",
      image: "/images/DRM.jpeg",
      description: [
        "Community System Strengthening empowers communities to participate actively in planning and monitoring health programs.",
        "Community-Led Monitoring (CLM) enables communities to track service delivery and identify barriers faced by patients.",
        "Domestic Resource Mobilization (DRM) and Community-Led Advocacy and Research (CLAR) promote sustainable community-driven solutions."
      ]
    },
    {
      title: "Community TB Prevention & Identification",
      image: "/images/clm1.jpeg",
      description: [
        "This project strengthens tuberculosis prevention by identifying potential TB cases early within communities.",
        "Community Health Promoters conduct outreach, awareness sessions, and TB screening activities.",
        "Contact tracing helps identify individuals exposed to TB so they can receive timely testing and treatment."
      ]
    },
    {
      title: "Increased TB Case Identification & Care",
      image: "/images/DRM.jpeg",
      description: [
        "This project focuses on improving TB detection and ensuring patients receive high-quality care.",
        "Diagnostic services such as chest X-rays and targeted screenings help identify cases earlier.",
        "Facility-based support groups provide psychosocial support, treatment literacy, and peer encouragement for TB patients."
      ]
    }
  ];

  return (
    <section className="bg-white">

      {/* Page header */}
      <div className="max-w-5xl mx-auto text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Our Projects
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          Our projects focus on strengthening community health systems,
          improving access to HIV and TB services, and empowering communities
          to lead sustainable solutions to their health challenges.
        </p>
      </div>

      {/* Projects */}
      <div className="max-w-7xl mx-auto px-6 pb-24 space-y-24">

        {projects.map((project, index) => {

          const reverse = index % 2 === 1;

          return (
            <motion.div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                reverse ? "md:flex-row-reverse" : ""
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              {/* Image */}
              <div className="relative h-[360px] w-full rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {project.title}
                </h2>

                <div className="mt-4 space-y-4 text-gray-600 leading-relaxed">
                  {project.description.map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
              </div>

            </motion.div>
          );
        })}

      </div>

    </section>
  );
}