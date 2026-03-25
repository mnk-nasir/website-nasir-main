import React from 'react';
import { motion } from 'framer-motion';
import { FaBookOpen, FaExternalLinkAlt } from 'react-icons/fa';

const Articles = () => {
    const articles = [
        { year: "2026", platform: "quiddity.beehiiv.com", title: "The Rise of Real-Time Databases: Why ClickHouse Is Winning the AI Era", link: "https://quiddity.beehiiv.com/p/on-the-road-for-agentic-ai-security" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Transfer Learning: Smarter AI Without Starting From Scratch", link: "https://quiddity.beehiiv.com/p/representation-vs-interaction" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "What Is an Artificial Neural Network & How It Works", link: "https://quiddity.beehiiv.com/p/when-control-is-relocated-not-contained" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Shipping Intelligence: The High-Stakes Reality of AI Deployment in 2026", link: "https://quiddity.beehiiv.com/p/autonomy-is-a-control-problem-not" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "The Most Ambitious Innovation Engine on (and off) Earth Inside the SpaceX–xAI Merger", link: "https://quiddity.beehiiv.com/p/is-the-spacex-xai-acquisition-the" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "The Multi-Agent Symphony", link: "https://quiddity.beehiiv.com/p/the-multi-agent-symphony" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Bounded Autonomy Requires Enforcement — Not Oversight", link: "https://quiddity.beehiiv.com/p/from-orchestration-to-authority" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "The Future of Productivity: Letting AI Run the 'Work About Work'", link: "https://quiddity.beehiiv.com/p/digital-identity-rights-framework" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "The Autonomy Myth: Why AI Isn't the Beginning", link: "https://quiddity.beehiiv.com/p/autonomy-was-already-here" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Multi-Agent Collaboration: The Operating System of Autonomous AI", link: "https://quiddity.beehiiv.com/p/malware-disguised-as-a-clawdbot-extension" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Voicebox", link: "https://quiddity.beehiiv.com/p/qsaf-qorvex-security-ai-framework" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "OpenClaw & Recursive Self-Improvement Real RSI Engine — or Just a Smart Self-Editing Runtime?", link: "https://quiddity.beehiiv.com/p/openclaw-and-recursive-self-improvement" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Securing the Agentic Pipeline — The Ackuity Approach", link: "https://quiddity.beehiiv.com/p/securing-the-agentic-pipeline-the" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "Chat with PDF Using Flash Gemini 2.0", link: "https://quiddity.beehiiv.com/p/announcing-general-availability-of" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "When Scale Stops Being the Problem: Designing Systems for Stability", link: "https://quiddity.beehiiv.com/p/from-scale-to-stability" },
        { year: "2026", platform: "quiddity.beehiiv.com", title: "The Illusion of Control: Why Modern Organizations Outgrew Hierarchy", link: "https://quiddity.beehiiv.com/p/the-quiet-collapse-of-hierarchy" },
        { year: "2025", platform: "quiddity.beehiiv.com", title: "Decoding the Future of AI Security: A First Look at the OWASP AIVSS Framework", link: "https://quiddity.beehiiv.com/p/decoding-the-future-of-ai-security" },
        { year: "2025", platform: "quiddity.beehiiv.com", title: "Building a Multi-Agent Finance Assistant with Supervisor Control", link: "https://quiddity.beehiiv.com/p/the-rule-of-two-vs-reality-why-metas" },
        { year: "2024", platform: "medium.com", title: "Customizing Artificial Intelligence: A Comprehensive Review of Personalization Strategies", link: "https://medium.com/@zafer.naseer/customizing-artificial-intelligence-a-comprehensive-review-of-personalization-strategies-ea286caf2f7a" },
        { year: "2024", platform: "medium.com", title: "A Comprehensive Review of LLM-Driven Automation in Machine Learning Pipelines", link: "https://medium.com/@zafer.naseer/a-comprehensive-review-of-llm-driven-automation-in-machine-learning-pipelines-ef4801bdb5ea" },
        { year: "2023", platform: "medium.com", title: "The Evolution of AI Research Assistants: Evaluating NotebookLM and Its Challengers", link: "https://medium.com/@zafer.naseer/the-evolution-of-ai-research-assistants-evaluating-notebooklm-and-its-challengers-6ce67491df8e" },
        { year: "2023", platform: "medium.com", title: "Architects of Ground Truth: The Leading Data Labeling Platforms of 2023", link: "https://medium.com/@zafer.naseer/architects-of-ground-truth-the-leading-data-labeling-platforms-of-2023-and-their-impact-on-machine-368156618445" },
        { year: "2023", platform: "medium.com", title: "The Generative AI Paradigm Shift: Key Milestones and Sectoral Impacts in 2023", link: "https://medium.com/@zafer.naseer/the-generative-ai-paradigm-shift-key-milestones-and-sectoral-impacts-in-2023-21dbe6f14578" },
        { year: "2022", platform: "medium.com", title: "The 2022 Algorithmic Evolution: A Review of Breakthroughs in AI and Machine Learning", link: "https://medium.com/p/fe87b0bcb276?postPublishedType=initial" },
        { year: "2021", platform: "medium.com", title: "Timeless Python Techniques: Elevating Code Efficiency and Readability", link: "https://medium.com/@zafer.naseer/timeless-python-techniques-elevating-code-efficiency-and-readability-e8955bb73213" },
        { year: "2020", platform: "medium.com", title: "A complete Guide to data management for Data Scientists.", link: "https://medium.com/@zafer.naseer/a-complete-guide-to-data-management-for-data-scientists-812b3e2afb32" },
        { year: "2019", platform: "medium.com", title: "Advancements in Cloud Data: A 2019 Retrospective on Smart Analytics", link: "https://medium.com/@zafer.naseer/advancements-in-cloud-data-a-2019-retrospective-on-smart-analytics-149585d69352" },
        { year: "2019", platform: "medium.com", title: "Analysis of Tableau 2019.3: The Augmented Analytics Frontier", link: "https://medium.com/@zafer.naseer/analysis-of-tableau-2019-3-the-augmented-analytics-frontier-d19dec0b0678" },
        { year: "2018", platform: "medium.com", title: "Historical Analysis: The 2018 Big Data & AI Ecosystem (Turck Report)", link: "https://medium.com/@zafer.naseer/historical-analysis-the-2018-big-data-ai-ecosystem-turck-report-95d5bf090593" },
        { year: "2018", platform: "medium.com", title: "The 2018 Big Data Paradigm Shift: Cloud, Transfer Learning, and GDPR", link: "https://medium.com/@zafer.naseer/the-2018-big-data-paradigm-shift-cloud-transfer-learning-and-gdpr-e9d72178b1d8" },
        { year: "2018", platform: "medium.com", title: "The 2018 Python Ecosystem: A Retrospective on the Libraries that Defined Data Science and AI", link: "https://medium.com/@zafer.naseer/the-2018-python-ecosystem-a-retrospective-on-the-libraries-that-defined-data-science-and-ai-b40388735515" }
    ];

    return (
        <section id="articles" className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="section-title">Published Articles</h2>
                
                <div className="grid-container" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="publications-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {articles.map((article, index) => (
                            <motion.div 
                                key={index} 
                                className="card"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                            >
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                                        <span className="project-tag" style={{ margin: 0 }}>{article.year}</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}><FaBookOpen style={{ marginRight: '5px' }}/> {article.platform}</span>
                                    </div>
                                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{article.title}</h4>
                                </div>
                                <a href={article.link} target="_blank" rel="noopener noreferrer" className="project-link" style={{ flexShrink: 0, marginLeft: '1rem' }}>
                                    Read <FaExternalLinkAlt />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Articles;
