import React from 'react';
import { motion } from 'framer-motion';
import { FaMicrophone, FaUsers, FaAward } from 'react-icons/fa';

const TechCommunity = () => {
    const events = [
        {
            id: 1,
            title: "Oracle APEX AI Utsav & Apex Seminar",
            role: "Featured Speaker",
            desc: "Delivered keynote on 'Unlock exclusive insights on Generative AI with Oracle APEX', inspiring the next generation of AI Product Managers.",
            icon: <FaAward />
        },
        {
            id: 2,
            title: "Global Hackathons",
            role: "Participant & Judge",
            desc: "Panelist Judge at INNOVEX (London) and Participant in Gemini Live Agent Challenge developing 'MNK Voice Agent Suite'.",
            icon: <FaUsers />
        },
        {
            id: 3,
            title: "Revolutionizing Health and Safety",
            role: "Speaker",
            desc: "Seminar discussing the critical role of AI and Digitalization at work and the future possibilities of AI technology in the EHS space.",
            icon: <FaMicrophone />
        }
    ];

    return (
        <section id="community" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Tech Community</h2>
                <p className="section-intro">Sharing knowledge and inspiring innovation at leading tech communities</p>

                <div className="grid-container">
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            className="card community-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="card-icon">{event.icon}</div>
                            <h3>{event.title}</h3>
                            <span className="card-role">{event.role}</span>
                            <p>{event.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default TechCommunity;
