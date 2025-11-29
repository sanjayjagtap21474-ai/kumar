import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "Bluemind transformed our customer service. We reduced response times by 90% while increasing satisfaction scores.",
        author: "Elena Rodriguez",
        role: "COO, TechFlow",
        logo: "TF"
    },
    {
        quote: "The ROI was immediate. The workflow automation they built saved us hiring two full-time admins.",
        author: "Marcus Johnson",
        role: "Founder, ScaleUp",
        logo: "SU"
    },
    {
        quote: "Their data analytics dashboard gave us visibility we never had before. Highly recommended for any data-driven company.",
        author: "Sarah Williams",
        role: "VP Marketing, DataCorp",
        logo: "DC"
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="section" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2>Trusted by Innovators</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{
                                background: 'var(--color-bg)',
                                padding: '40px',
                                borderRadius: '16px',
                                position: 'relative'
                            }}
                        >
                            <Quote size={40} color="var(--color-primary)" style={{ opacity: 0.2, marginBottom: '20px' }} />
                            <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '30px', lineHeight: '1.6' }}>"{item.quote}"</p>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: 'var(--color-bg-alt)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    color: 'var(--color-accent)',
                                    border: '1px solid rgba(255,255,255,0.1)'
                                }}>
                                    {item.logo}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '2px' }}>{item.author}</h4>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
