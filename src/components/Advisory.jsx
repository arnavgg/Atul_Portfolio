import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Users, TrendingUp, Mic2, Coffee, Lightbulb } from 'lucide-react';

const Advisory = () => {
    const opportunities = [
        {
            icon: <TrendingUp />,
            title: "Strategic Advisory",
            desc: "Operating model design and growth strategy for organizations scaling across borders."
        },
        {
            icon: <Users />,
            title: "Executive Mentoring",
            desc: "One-on-one sessions for modern operators navigating global workforce complexity."
        },
        {
            icon: <Lightbulb />,
            title: "Think Tank Participation",
            desc: "Collaborative research on the future of work, AI talent equity, and digital frontiers."
        },
        {
            icon: <Mic2 />,
            title: "Keynote Speaking",
            desc: "Provocative, high-authority talks on talent transformation and scaling global systems."
        },
        {
            icon: <Coffee />,
            title: "Strategic Collaborations",
            desc: "Partnering with founders and investors on high-equity, high-impact transformations."
        },
        {
            icon: <MessageSquare />,
            title: "Executive Conversations",
            desc: "Private roundtables for leaders solving for the next decade of digital work."
        }
    ];

    return (
        <section id="advisory" className="advisory section-bg">
            <div className="container">
                <h2 className="section-title text-center">Opportunities to <br /><span className="gradient-text">Work Together.</span></h2>
                <p className="section-subtitle text-center">
                    Building long-term legacy through strategic partnerships and shared expertise.
                </p>

                <div className="work-grid">
                    {opportunities.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="advisory-card"
                        >
                            <div className="advisory-icon">{item.icon}</div>
                            <h3 className="advisory-title">{item.title}</h3>
                            <p className="advisory-desc">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{ marginTop: '5rem', textAlign: 'center' }}>
                    <a href="#contact" className="btn btn-primary" style={{ padding: '1.5rem 3rem' }}>
                        Inquire About Advisory Roles
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Advisory;
