import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Globe, Cpu, Users, Layers, Zap } from 'lucide-react';

const Work = () => {
    const initiatives = [
        {
            icon: <Globe className="card-icon" />,
            title: "Global Talent Enablement",
            description: "Designing operating models that tap into global talent pools across APAC, LATAM, and India.",
            tag: "STRATEGY"
        },
        {
            icon: <Cpu className="card-icon" />,
            title: "Digital Workforce Advisory",
            description: "Guiding organizations through the transition to digital-first, AI-augmented workforce structures.",
            tag: "ADVISORY"
        },
        {
            icon: <Briefcase className="card-icon" />,
            title: "Operating Model Design",
            description: "Building resilient 'operating systems' for growth, ensuring scalability across multiple domains.",
            tag: "OPERATIONS"
        },
        {
            icon: <Zap className="card-icon" />,
            title: "AI-Enabled Work Models",
            description: "Implementing practical AI transformations that enhance productivity and talent retention.",
            tag: "FUTURE OF WORK"
        },
        {
            icon: <Users className="card-icon" />,
            title: "Talent Transformation",
            description: "Strategic leadership on workforce transformation for corporations and emerging startups.",
            tag: "LEADERSHIP"
        },
        {
            icon: <Layers className="card-icon" />,
            title: "Technology Services",
            description: "Leveraging technology-enabled services to drive efficiency in global delivery centers.",
            tag: "TECHNOLOGY"
        }
    ];

    return (
        <section id="work" className="work">
            <div className="container">
                <div className="work-header">
                    <h2 className="section-title text-center">Current <span className="gradient-text">Focus Areas</span></h2>
                    <p className="section-subtitle text-center">
                        Driving impact through strategic advisory and operational excellence across global borders.
                    </p>
                </div>

                <div className="work-grid">
                    {initiatives.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="work-card"
                        >
                            <div className="card-tag">{item.tag}</div>
                            <div className="card-icon-container">
                                {item.icon}
                            </div>
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-description">{item.description}</p>
                            <div className="card-footer">
                                <span className="read-more">Learn More <Zap size={14} /></span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
