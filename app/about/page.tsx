'use client';

import PageHeader from '../components/PageHeader';
import { motion } from 'framer-motion';

export default function AboutPage() {
    const teamMembers = [
        {
            name: 'John Doe',
            role: 'Executive Director',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        },
        {
            name: 'Jane Smith',
            role: 'Program Director',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        },
        {
            name: 'Mike Johnson',
            role: 'Operations Manager',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        },
    ];

    return (
        <main>
            <PageHeader
                title="About Us"
                subtitle="Learn more about our mission, vision, and dedicated team."
                backgroundImage="/images/human.jpeg" 
            />

            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl mx-auto text-center mb-16"
                    >
                        <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Founded in 2010, our organization has been at the forefront of creating positive change
                            in communities worldwide. We believe in the power of collective action and sustainable
                            solutions to address the most pressing challenges facing our world today.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                className="text-center"
                            >
                                <div className="relative w-48 h-48 mx-auto mb-4">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="rounded-full object-cover w-full h-full"
                                    />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                                <p className="text-gray-600">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="bg-white p-8 rounded-lg shadow-lg"
                        >
                            <h2 className="text-3xl font-bold mb-6 text-center">Our Core Values</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Transparency</h3>
                                    <p className="text-gray-600">
                                        We believe in complete transparency in our operations, use of funds and proper documentation.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
                                    <p className="text-gray-600">
                                        Our solutions are designed to create lasting impact on the team, members and self-sustaining communities.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Empowerment</h3>
                                    <p className="text-gray-600">
                                        We focus on empowering communities to lead their own development ensuring the health sector is everyone's responsibility hence the slogan: <br /> <br />
                                        <strong>"AFYA YETU JUKUMU LETU".</strong> 
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </main>
    );
}
