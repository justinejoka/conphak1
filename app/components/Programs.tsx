'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

// Dynamically import react-slick (client-side only)
const Slider = dynamic(() => import('react-slick'), { ssr: false });

interface Program {
  title: string;
  desc: string[];
  img: string;
  link?: string;
}

export default function Programs() {
  const programs: Program[] = [
    {
      title: 'HIV Retention to Care',
      desc: [
        'This program supports people living with HIV to remain engaged in care and adhere to treatment.',
        'We promote treatment literacy to help clients understand their medication and the importance of consistent clinic visits.',
        'Through defaulter tracing, our teams actively follow up with clients who miss appointments and link them back to care.',
      ],
      img: '/images/CLM.jpeg',
      link: '#',
    },
    {
      title: 'Awareness Drive',
      desc: [
        'Our Awareness Drive strengthens community knowledge, reduces stigma, and promotes open dialogue around HIV and health.',
        'We engage communities through support groups, structured dialogues, and community forums, working closely with Councils of Elders and local leaders.',
      ],
      img: '/images/human.jpeg',
      link: '#',
    },
    {
      title: 'PMTCT – Prevention of Mother-to-Child Transmission of HIV',
      desc: [
        'This program aims to prevent the transmission of HIV from mothers to their children.',
        'We support pregnant and breastfeeding women through early testing, treatment adherence, and continuous follow-up.',
      ],
      img: '/images/AIDS.jpeg',
      link: '#',
    },
    {
      title: 'Capacity Building & Service Delivery',
      desc: [
        'This program empowers communities by strengthening skills, leadership, and service delivery.',
        'We support community art groups and peer-led support groups to promote health awareness and sustainable development.',
      ],
      img: '/images/clm1.jpeg',
      link: '#',
    },
    {
      title: 'Community System Strengthening',
      desc: [
        'This program empowers communities to participate in planning, monitoring, and improving health and social programs.',
        'Through Community-Led Monitoring (CLM), communities track service delivery and identify gaps.',
        'Domestic Resource Mobilization (DRM) supports sustainable, community-owned solutions.',
        'Community-Led Advocacy and Research (CLAR) enables evidence-based policy engagement.',
      ],
      img: '/images/DRM.jpeg',
      link: '#',
    },
    {
      title: 'Community TB Prevention and Identification',
      desc: [
        'This program strengthens TB prevention and early identification through Community Health Promoters.',
        'We conduct contact tracing to identify individuals exposed to TB.',
        'Treatment interrupter tracing improves adherence and treatment completion.',
      ],
      img: '/images/clm1.jpeg',
      link: '#',
    },
    {
      title: 'Increased TB Case Identification and Care',
      desc: [
        'This program improves early TB detection and patient-centered care.',
        'Chest X-rays and targeted diagnostics identify TB cases among high-risk populations.',
        'Facility-based TB support groups provide psychosocial and treatment literacy support.',
      ],
      img: '/images/DRM.jpeg',
      link: '#',
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: true,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <Slider {...settings} className="program-carousel">
        {programs.map(({ title, desc, img, link }, idx) => (
          <div key={idx} className="flex justify-center">
            <motion.div
              className="flex flex-col md:flex-row items-start md:items-center gap-6 w-full max-w-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Image */}
              <div className="md:w-1/2 w-full rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={img}
                  alt={`${title} program image`}
                  width={600}
                  height={400}
                  priority={idx === 0}
                  className="w-full h-72 md:h-96 object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Text */}
              <div className="md:w-1/2 w-full md:pl-6 text-center md:text-left flex flex-col">
                <h4 className="text-red-600 text-sm uppercase mb-4">
                  Programs
                  <span className="block w-8 h-0.5 bg-red-600 mt-2"></span>
                </h4>

                <h1 className="text-2xl font-bold mb-3">{title}</h1>

                <div className="space-y-2 text-gray-700 mb-4">
                  {desc.map((paragraph, i) => (
                    <p key={i} className="text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {link && (
                  <a
                    href={link}
                    className="w-max mt-2 px-4 py-2 border border-red-600 text-red-600 rounded-full hover:bg-red-50 transition"
                  >
                    Learn More
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        ))}
      </Slider>

      {/* Slick fixes */}
      <style jsx global>{`
        .program-carousel .slick-slide {
          display: flex !important;
          justify-content: center;
        }
        .program-carousel .slick-dots {
          bottom: -30px;
        }
      `}</style>
    </section>
  );
}
