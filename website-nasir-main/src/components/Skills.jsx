import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skills = {
        Cloud_Architecture: ["AWS", "Oracle Cloud Infrastructure (OCI)", "Microsoft Azure", "Mainframe Modernization"],
        AI_ML: ["LLMs", "Diffusion Models", "YOLO", "U-Net", "Text-to-SQL", "Data Augmentation"],
        Tools_Platforms: ["OCI PostgreSQL", "FiftyOne", "Oracle APEX", "DataQuest", "GitHub", "MongoDB"],
        Full_Stack: ["Java (Spring Boot)", "Node.js", "React", "C# / ASP.NET MVC", "FastAPI"]
    };

    return (
        <section id="skills" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Technical Expertise</h2>

                <div className="skills-container">
                    {Object.entries(skills).map(([category, items]) => (
                        <div key={category} className="skill-category">
                            <h3>{category.replace('_', ' & ')}</h3>
                            <div className="skill-grid">
                                {items.map(skill => (
                                    <span key={skill} className="skill-pill">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
