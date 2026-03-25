import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy } from 'react-icons/fa';

const Awards = () => {
    return (
        <section id="awards" className="section">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="awards-container"
            >
                <h2 className="section-title">Awards</h2>

                <div className="spotlight-card">
                    <div className="spotlight-icon">
                        <FaTrophy title="Emerging AI Startup of the Year 2025" />
                    </div>
                    <div className="spotlight-content">
                        <h3>Matchpoint AI - Emerging AI Startup of the Year 2025</h3>
                        <p>Recognized for outstanding innovation and business growth with an AI-driven market intelligence platform for startup-investor matching.</p>
                        <div className="spotlight-badge">Winner 2025</div>
                    </div>
                    {/* Placeholder for images if user had them, using a div for now */}
                    <div className="spotlight-image-placeholder">
                        <span>Award Ceremony Photo</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Awards;
