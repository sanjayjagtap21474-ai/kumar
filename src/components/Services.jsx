import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Workflow, LineChart, Users, Database, Globe } from 'lucide-react';

const services = [
    {
        icon: <Database size={32} />,
        title: 'CRM Automations',
        description: 'Seamlessly sync data between your marketing tools and CRM, ensuring your team always has the latest info.'
    },
    {
        icon: <MessageSquare size={32} />,
        title: 'WhatsApp Bots',
        description: 'Intelligent 24/7 customer support agents that handle queries, book appointments, and qualify leads instantly.'
    },
    {
        icon: <Users size={32} />,
        title: 'Lead Capture Systems',
        description: 'Automated outreach systems that find and nurture potential clients, filling your pipeline while you sleep.'
    },
    {
        icon: <Workflow size={32} />,
        title: 'Workflow Automation',
        description: 'Streamline operations by connecting your favorite apps. We automate repetitive tasks to save you hours every week.'
    },
    {
        icon: <Globe size={32} />,
        title: 'Website Development',
        description: 'High-performance, AI-integrated websites designed to convert visitors into loyal customers.'
    },
    {
        icon: <LineChart size={32} />,
        title: 'Sales Tracking System',
        description: 'Turn raw data into actionable insights. Our AI systems analyze trends to help you make smarter business decisions.'
    }
];

const Services = () => {
    return (
        <section id="services" className="section" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ marginBottom: '16px' }}>Our Expertise</h2>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        We leverage cutting-edge AI technology to transform your business processes and drive growth.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px'
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            style={{
                                background: 'var(--color-bg)',
                                padding: '30px',
                                borderRadius: '16px',
                                border: '1px solid rgba(255,255,255,0.05)',
                                transition: 'border-color 0.3s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}
                        >
                            <div style={{
                                color: 'var(--color-accent)',
                                marginBottom: '20px',
                                background: 'rgba(6, 182, 212, 0.1)',
                                width: '60px',
                                height: '60px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ marginBottom: '12px' }}>{service.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
