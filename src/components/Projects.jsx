import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const projects = [
        {
            title: "Matchpoint AI",
            desc: "An AI-driven market intelligence platform and multi-tenant SaaS that automates startup–investor matching.",
            link: "https://www.matchpoint-ai.co/",
            tags: ["OpenAI", "Pinecone", "FastAPI", "React"]
        },
        {
            title: "MNK Voice Agent",
            desc: "End-to-end AI platform automating high-volume customer interactions using Gemini 2.0 Flash.",
            link: "https://github.com/mnk-nasir/mnk-voice-agent",
            tags: ["Voice AI", "Gemini 2.0", "Orchestration"]
        },
        {
            title: "Salomi EHS Platform",
            desc: "A mission-critical EHS SaaS platform digitizing industrial safety for Saudi Arabia's logistics sectors.",
            link: "https://salomi.com.sa/",
            tags: [".NET MVC", "SQL Server", "AngularJS"]
        },
        {
            title: "Rostan Asset Management (RAMS)",
            desc: "AI-powered Asset Intelligence platform centralizing physical and digital asset lifecycles.",
            link: "https://rostantechnologies.com/product/asset-management",
            tags: ["Laravel", "Elasticsearch", "React"]
        },
        {
            title: "Chat.FileMyRTI",
            desc: "Full-stack MERN application integrating an AI chatbot with NLP for real-time RTI chat functionality.",
            link: "https://chat.filemyrti.com/",
            tags: ["MERN Stack", "OpenAI", "Firebase"]
        },
        {
            title: "RTI Service Platform",
            desc: "Full-stack platform providing comprehensive services for Right to Information (RTI) applications.",
            link: "https://rtionlinedelhi.filemyrti.com/",
            tags: ["Node.js", "Express", "MySQL"]
        }
    ];

    return (
        <section id="projects" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Projects</h2>

                <div className="grid-container">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="card project-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="project-image">
                                {/* Placeholder for project image */}
                                <div style={{ width: '100%', height: '100%', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {project.title}
                                </div>
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.desc}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}
                                </div>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                                    View Project <FaExternalLinkAlt />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
