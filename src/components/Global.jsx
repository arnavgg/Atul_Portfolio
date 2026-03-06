import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

const Global = () => {
    const regions = [
        { name: "Asia-Pacific", focus: "Scaling operations and fintech innovation across emerging markets." },
        { name: "Latin America", focus: "Global delivery centers and talent strategy transformation." },
        { name: "India", focus: "Workforce technology and high-scale talent enablement." },
        { name: "Global Frontiers", focus: "Cross-border operating models for digital-first organizations." }
    ];

    return (
        <section id="global" className="global section-bg">
            <div className="container">
                <div className="about-grid" style={{ alignItems: 'flex-start' }}>
                    <div>
                        <h2 className="section-title">A Strategic <br /><span className="gradient-text">Global Worldview.</span></h2>
                        <p className="about-text" style={{ fontSize: '1.2rem' }}>
                            Deep operational roots in the world's most dynamic growth markets.
                        </p>
                    </div>
                    <div className="global-grid">
                        {regions.map((region, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="region-card"
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                                    <Globe size={16} />
                                </div>
                                <h3 className="region-name">{region.name}</h3>
                                <p className="region-focus">{region.focus}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Global;
