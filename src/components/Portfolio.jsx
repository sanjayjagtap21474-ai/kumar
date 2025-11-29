import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
    {
        title: 'E-commerce AI Assistant',
        category: 'Chatbot & Support',
        result: '30% Increase in Sales',
        description: 'A custom AI shopping assistant that helps customers find products and answers queries instantly.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        title: 'Real Estate Auto-Scheduler',
        category: 'Workflow Automation',
        result: '15hrs/week Saved',
        description: 'Automated lead qualification and viewing scheduling system for a top-tier real estate agency.',
        color: 'from-purple-500 to-pink-500'
    },
    {
        title: 'Financial Analytics Dashboard',
        category: 'Data Analytics',
        result: 'Real-time Insights',
        description: 'A comprehensive dashboard aggregating data from multiple sources to provide actionable financial intelligence.',
        color: 'from-emerald-500 to-teal-500'
    }
];

const Portfolio = () => {
    return (
        <section id="portfolio" className="section">
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '60px', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <h2 style={{ marginBottom: '16px' }}>Selected Work</h2>
                        <p style={{ color: 'var(--color-text-muted)', maxWidth: '500px' }}>
                            See how we've helped businesses across industries achieve efficiency and growth through automation.
                        </p>
                    </div>
                    <a href="#contact" className="btn btn-outline">View All Projects</a>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="project-card"
                            style={{
                                position: 'relative',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                backgroundColor: 'var(--color-bg-alt)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                group: 'group'
                            }}
                        >
                            {/* Image Placeholder */}
                            <div style={{
                                height: '240px',
                                background: `linear-gradient(135deg, var(--color-bg), var(--color-bg-alt))`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    opacity: 0.2,
                                    background: `linear-gradient(to right, ${index === 0 ? '#3b82f6' : index === 1 ? '#8b5cf6' : '#10b981'}, transparent)`
                                }} />
                                <span style={{ fontSize: '5rem', fontWeight: 'bold', opacity: 0.05, color: 'white' }}>0{index + 1}</span>
                            </div>

                            <div style={{ padding: '30px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                                    <div>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                                            {project.category}
                                        </span>
                                        <h3 style={{ fontSize: '1.5rem', marginTop: '8px' }}>{project.title}</h3>
                                    </div>
                                    <a href="#" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--color-white)', transition: 'background 0.3s' }}>
                                        <ArrowUpRight size={20} />
                                    </a>
                                </div>

                                <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>{project.description}</p>

                                <div style={{ display: 'inline-block', padding: '6px 12px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: 'var(--color-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
                                    {project.result}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
