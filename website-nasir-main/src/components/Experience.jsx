import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
    return (
        <section id="experience" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Experience & Education</h2>

                <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                    <div>
                        <h3 className="section-subtitle">Experience</h3>
                        <div className="timeline">
                            <div className="timeline-item">
                                <span className="timeline-dot"></span>
                                <span className="timeline-date">2023 - Present</span>
                                <h4 className="timeline-title">Platform Engineer</h4>
                                <p className="timeline-company">The Guardian | UK</p>
                                <p>Digital Publishing & Subscriptions</p>
                            </div>
                            <div className="timeline-item">
                                <span className="timeline-dot"></span>
                                <span className="timeline-date">2023 - Present</span>
                                <h4 className="timeline-title">Product Developer</h4>
                                <p className="timeline-company">ROSTAN Inc. | UK, India & GCC</p>
                                <p>Asset Management</p>
                            </div>
                            <div className="timeline-item">
                                <span className="timeline-dot"></span>
                                <span className="timeline-date">2021 - 2023</span>
                                <h4 className="timeline-title">Platform Engineer</h4>
                                <p className="timeline-company">SALOMI (Out2Sol) | Saudi Arabia</p>
                                <p>Safety & Cloud Solutions</p>
                            </div>
                            <div className="timeline-item">
                                <span className="timeline-dot"></span>
                                <span className="timeline-date">2019 - 2020</span>
                                <h4 className="timeline-title">Freelance Developer</h4>
                                <p className="timeline-company">FOURA'AI Assets | Remote</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="section-subtitle">Education</h3>
                        <div className="timeline">
                            <div className="timeline-item">
                                <span className="timeline-dot"></span>
                                <span className="timeline-date">2010</span>
                                <h4 className="timeline-title">MBA (Finance and Strategy)</h4>
                                <p className="timeline-company">JNTU</p>
                            </div>
                            <div className="timeline-item">
                                <span className="timeline-dot"></span>
                                <span className="timeline-date">2007</span>
                                <h4 className="timeline-title">B.Com (Commerce)</h4>
                                <p className="timeline-company">Osmania University</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
