import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, FileText, Mic, Presentation } from 'lucide-react';

const ThoughtLeadership = () => {
    const content = [
        {
            icon: <Youtube />,
            type: "Keynote",
            title: "The Future of Digital Workforce",
            source: "Global Talent Summit"
        },
        {
            icon: <FileText />,
            type: "Article",
            title: "Operating Systems for Growth",
            source: "Harvard Business Review (Contributor)"
        },
        {
            icon: <Mic />,
            type: "Podcast",
            title: "Scaling Across Borders",
            source: "Modern Operator Series"
        },
        {
            icon: <Presentation />,
            type: "Panel",
            title: "AI and the Global Talent Equity",
            source: "Think Tank 2025"
        }
    ];

    return (
        <section id="thoughts" className="thoughts">
            <div className="container">
                <h2 className="section-title">Thought <span className="gradient-text">Leadership.</span></h2>
                <div className="work-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                    {content.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="work-card"
                            style={{ padding: '2rem' }}
                        >
                            <div style={{ color: 'var(--accent-primary)', marginBottom: '1.5rem' }}>
                                {item.icon}
                            </div>
                            <span style={{ fontSize: '0.8rem', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '1px' }}>{item.type}</span>
                            <h3 style={{ fontSize: '1.2rem', margin: '0.5rem 0 1rem' }}>{item.title}</h3>
                            <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>{item.source}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ThoughtLeadership;
