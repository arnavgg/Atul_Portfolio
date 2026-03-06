import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Global from './components/Global';
import Book from './components/Book';
import ThoughtLeadership from './components/ThoughtLeadership';
import Advisory from './components/Advisory';

function App() {
    return (
        <div className="app">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Work />
                <Global />
                <ThoughtLeadership />
                <Advisory />
                <Book />

                <section id="contact" className="container">
                    <div className="contact-grid">
                        <div className="contact-info">
                            <h2 className="section-title">Let's UnderLine the <br /><span className="gradient-text">Next Frontier.</span></h2>
                            <p style={{ fontSize: '1.2rem', opacity: 0.7, marginBottom: '3rem' }}>
                                Available for advisory roles, speaking engagements, and strategic collaborations.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <a href="mailto:contact@atulbhave.com" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>contact@atulbhave.com</a>
                                <a href="https://linkedin.com/in/atulbhave" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>LinkedIn</a>
                            </div>
                        </div>
                        <div className="contact-form">
                            <form onSubmit={(e) => e.preventDefault()}>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" placeholder="Your name" />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" placeholder="Your email" />
                                </div>
                                <div className="form-group">
                                    <label>Inquiry Type</label>
                                    <select style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '4px' }}>
                                        <option>Strategic Advisory</option>
                                        <option>Speaking Invitation</option>
                                        <option>Executive Mentoring</option>
                                        <option>Think Tank Collaboration</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea rows="4" placeholder="How can we work together?"></textarea>
                                </div>
                                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send Inquiry</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer style={{ padding: '4rem 0 3rem', borderTop: '1px solid var(--glass-border)', background: 'var(--bg-color)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem', textAlign: 'left' }}>
                        <div>
                            <h3 className="gradient-text" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>ATUL BHAVE</h3>
                            <p style={{ opacity: 0.6 }}>Builder • Operator • Investor • Advisor</p>
                        </div>
                        <div>
                            <h4 style={{ marginBottom: '1.5rem' }}>Navigation</h4>
                            <ul style={{ listStyle: 'none', opacity: 0.6, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                <li><a href="#about">About</a></li>
                                <li><a href="#work">Focus Areas</a></li>
                                <li><a href="#book">UnderLine This</a></li>
                                <li><a href="#advisory">Work Together</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ marginBottom: '1.5rem' }}>Social</h4>
                            <ul style={{ listStyle: 'none', opacity: 0.6, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                <li><a href="https://linkedin.com/in/atulbhave" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                                <li><a href="#newsletter">Newsletter</a></li>
                            </ul>
                        </div>
                    </div>
                    <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', opacity: 0.4, fontSize: '0.9rem', textAlign: 'center' }}>
                        <p>© {new Date().getFullYear()} Atul Bhave. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
