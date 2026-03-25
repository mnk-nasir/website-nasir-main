import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const Certifications = () => {
    return (
        <section id="certifications" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Certifications</h2>

                <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                    {[
                        "Cloud-Native Architecture & Platform Design (OCI, 2023)",
                        "Agile Product Ownership (PSM I)",
                        "SaaS Product Thinking & MVP Execution (2022)",
                        "AI/BI for Analyst",
                        "Certified Professional Scrum Master I (PSM-I)",
                        "Discovery elearning Business Systems Analyst Certificate",
                        "AI Engineer Certification",
                        "Data Analyst - Big 4 Ready Certification",
                        "AI and Data Scientist Certification",
                        "Python Certification",
                        "Node.js Certification",
                        "DevOps Engineer Certification",
                        "Data Analyst Certification"
                    ].map((cert, i) => (
                        <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }}>
                            <FaCertificate size={24} color="var(--accent-color)" style={{ flexShrink: 0 }} />
                            <div>
                                <h4 style={{ margin: 0, fontSize: '1rem' }}>{cert}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Certifications;
