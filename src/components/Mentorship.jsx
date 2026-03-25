import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';

const Mentorship = () => {
    return (
        <section id="mentorship" className="section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Mentorship</h2>

                <div className="grid-container">
                    <div className="card mentorship-card">
                        <h3>Professional Mentoring</h3>
                        <div style={{ textAlign: 'left', marginTop: '1rem' }}>
                            <ul style={{ listStyleType: 'disc', paddingLeft: '20px', lineHeight: '1.8' }}>
                                <li><strong>ABEL.ai</strong> - Subject Matter Expert & Volunteer (2020 - Present)</li>
                                <li><strong>Topmate</strong> - Mentor (2025 - Present)</li>
                                <li><strong>MinT (Mentors in Tech, USA)</strong> - Strategy, learning, and education in AI & ML (2024 - Present)</li>
                                <li><strong>1MM (One Million Mentors, UK)</strong> - Strategy, learning, and education in AI & ML (2025 - Present)</li>
                                <li><strong>Product Led Alliance</strong> - Featured Speaker & Mentor (2020 - Present)</li>
                                <li><strong>Newham Volunteers</strong> - Mentor (2024 - Present)</li>
                            </ul>
                        </div>
                    </div>

                    <div className="card mentorship-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h3>Book a 1:1 Session</h3>
                        <p className="section-intro" style={{ margin: '1rem auto' }}>
                            Looking for guidance on AI strategy, autonomous agents, or career growth? Schedule a session with me via Topmate.
                        </p>
                        <a href="https://topmate.io/nasiruddin_mohammed" target="_blank" rel="noopener noreferrer" className="mentor-btn">
                            <FaCalendarAlt style={{ marginRight: '0.5rem' }} /> Schedule on Topmate
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Mentorship;
