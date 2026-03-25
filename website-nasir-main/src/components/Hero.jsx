import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="about" className="section hero-section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="hero-title">About Me</h1>
                <div className="underline"></div>

                <p className="hero-text">
                    Mohammed Nasiruddin is an established Platform Engineer specializing in Product-Led Development (PLD) and the orchestration of AI/ML-enabled SaaS architectures. His expertise focuses on designing and scaling API-first, multi-tenant platforms that integrate machine learning capabilities for enterprise automation and compliance. By leveraging Cloud-Native infrastructure (OCI, AWS, Azure) and event-driven engines, he engineers modular products designed for rapid scalability and data-driven performance. His technical contributions include the development of autonomous asset lifecycle engines, EHS statistics heatmaps, and secure middleware for distributed regulatory environments. Utilizing a full-stack approach with Java (Spring Boot) and Oracle APEX, his work prioritizes technical robustness, modularity, and the seamless integration of predictive analytics into B2B solution frameworks.
                </p>
            </motion.div>

            <motion.div
                className="papers-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <h3 className="section-subtitle">Select Papers</h3>

                <div className="paper-card">
                    <h4>Trusted Crowdfunding with Blockchain Technology</h4>
                </div>

                <div className="paper-card">
                    <h4>Document Classification & NLP on Unstructured Data</h4>
                </div>

                <div className="paper-card">
                    <h4>Anomaly Detection Using Machine Learning</h4>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
