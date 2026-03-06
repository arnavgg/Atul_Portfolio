import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="glow-accent" style={{ top: '10%', left: '10%' }}></div>
            <div className="glow-accent" style={{ bottom: '10%', right: '10%', background: 'var(--accent-secondary)' }}></div>

            <div className="container hero-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="hero-content"
                >
                    <h2 className="hero-eyebrow">Builder • Operator • Investor • Advisor</h2>
                    <h1 className="hero-title">
                        Scaling Innovation across <span className="gradient-text">Global Frontiers.</span>
                    </h1>
                    <p className="hero-description">
                        Strategic advisor to high-growth organizations, expert in digital workforce transformation, and author of the upcoming book <span className="italic-highlight">“UnderLine This.”</span>
                    </p>

                    <div className="hero-actions">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="btn btn-primary"
                        >
                            Book a Call <ArrowRight size={18} />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#newsletter"
                            className="btn btn-secondary"
                        >
                            Join the Newsletter <Mail size={18} />
                        </motion.a>
                        <a href="#book" className="btn btn-ghost">About the Book</a>
                    </div>
                </motion.div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
