import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Book = () => {
    return (
        <section id="book" className="book">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="book-section"
                >
                    <div className="book-content">
                        <span className="book-badge">COMING SOON</span>
                        <h2 className="book-title">UnderLine <span className="gradient-text">This.</span></h2>
                        <p className="book-description">
                            A deep dive into the hidden operating systems of high-impact leadership and global scale. Lessons from the front lines of the digital workforce transformation.
                        </p>

                        <div id="newsletter" className="book-form">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Join the exclusive waitlist</h3>
                            <div style={{ display: 'flex', gap: '1rem', maxWidth: '400px' }}>
                                <input
                                    type="email"
                                    placeholder="Your executive email"
                                    style={{
                                        flexGrow: 1,
                                        padding: '1rem',
                                        borderRadius: '4px',
                                        border: '1px solid var(--glass-border)',
                                        background: 'rgba(255,255,255,0.05)',
                                        color: '#fff'
                                    }}
                                />
                                <button className="btn btn-primary" style={{ padding: '0 1.5rem' }}>
                                    <ArrowRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Book;
