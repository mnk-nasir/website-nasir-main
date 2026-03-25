import React from 'react';
import { motion } from 'framer-motion';

const Conferences = () => {
    const conferences = [
        {
            title: "High-Impact In-Person Summits",
            items: [
                "DTX/UCX London (Oct 2024): Advanced digital projects across DevOps, Cyber Security.",
                "Future-Proofing Infrastructure (Dec 2024): Architectural requirements for GenAI.",
                "AWS Summit London (April 2025): Cloud Adaptation strategies.",
                "Cloud World / Oracle Day (May 2025): Emerging cloud technologies.",
                "Leap 2023 (Riyadh, Saudi Arabia): Global innovation and future-tech trends."
            ]
        },
        {
            title: "Technical Workshops & Lab Series",
            items: [
                "OCI Developer Coaching (Feb 2025): Built an Airport Chatbot using OCI PostgreSQL, GenAI.",
                "DataQuest Project Lab: Hands-on experience in Credit Card Customer Segmentation.",
                "Microsoft ISV AI Envisioning Day (April 2025): Frameworks for developing AI solutions."
            ]
        }
    ];

    return (
        <section id="conferences" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Conferences & Technical Workshops</h2>
                
                <div className="grid-container">
                    {conferences.map((conf, index) => (
                        <div key={index} className="card">
                            <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>{conf.title}</h3>
                            <ul style={{ listStyleType: 'circle', paddingLeft: '20px', lineHeight: '1.8' }}>
                                {conf.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Conferences;
