import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="about section-bg">
            <div className="container">
                <div className="about-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-image-container"
                    >
                        <div className="about-image-placeholder">
                            <div className="image-overlay"></div>
                            {/* This would be an executive portrait */}
                            <div className="placeholder-text">ATUL BHAVE</div>
                        </div>
                        <div className="about-stats">
                            <div className="stat-item">
                                <span className="stat-number">20+</span>
                                <span className="stat-label">Years Experience</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">15+</span>
                                <span className="stat-label">Countries Impacted</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-content"
                    >
                        <h2 className="section-title">Strategic Clarity in a <br /><span className="gradient-text">Connected World.</span></h2>
                        <p className="about-lead">
                            Atul Bhave is a cross-domain builder, global operator, and strategic advisor with a career defined by scaling complex operations across Asia-Pacific, Latin America, and India.
                        </p>
                        <p className="about-text">
                            With an investor mindset and a practical point of view on digital transformation, Atul helps organizations navigate the evolving landscape of the global workforce. His approach combines executive sophistication with the raw energy needed to build and scale in emerging markets.
                        </p>
                        <p className="about-text">
                            Currently focused on global talent enablement and AI-enabled work models, Atul bridge the gap between legacy corporate structures and the future of work.
                        </p>

                        <div className="about-tags">
                            <span className="tag">Global Operator</span>
                            <span className="tag">Talent Strategist</span>
                            <span className="tag">Strategic Advisor</span>
                            <span className="tag">Investor</span>
                            <span className="tag">Author</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
