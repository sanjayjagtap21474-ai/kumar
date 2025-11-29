import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        price: '₹999',
        period: '/month',
        description: 'Perfect for small businesses starting their automation journey.',
        features: ['1 AI Chatbot', '5 Automated Workflows', 'Basic Analytics', 'Email Support'],
        highlight: false
    },
    {
        name: 'Business',
        price: '₹2,499',
        period: '/month',
        description: 'For scaling companies needing comprehensive automation systems.',
        features: ['Advanced AI Agents', 'Unlimited Workflows', 'Custom Dashboard', 'Priority Support', 'CRM Integration'],
        highlight: true
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'Tailored solutions for large organizations with complex needs.',
        features: ['Dedicated AI Engineer', 'On-premise Deployment', 'SLA Guarantee', '24/7 Phone Support', 'Custom Model Training'],
        highlight: false
    }
];

const Pricing = () => {
    return (
        <section id="pricing" className="section">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2>Simple, Transparent Pricing</h2>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Choose the plan that fits your business needs. No hidden fees.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'center' }}>
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{
                                background: plan.highlight ? 'linear-gradient(145deg, rgba(59, 130, 246, 0.1), rgba(10, 15, 28, 0.8))' : 'var(--color-bg-alt)',
                                border: plan.highlight ? '1px solid var(--color-primary)' : '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '24px',
                                padding: '40px',
                                position: 'relative',
                                transform: plan.highlight ? 'scale(1.05)' : 'scale(1)',
                                zIndex: plan.highlight ? 2 : 1,
                                boxShadow: plan.highlight ? '0 20px 50px rgba(59, 130, 246, 0.1)' : 'none'
                            }}
                        >
                            {plan.highlight && (
                                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-primary)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>
                                    Most Popular
                                </div>
                            )}

                            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{plan.name}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '24px', minHeight: '40px' }}>{plan.description}</p>

                            <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '32px' }}>
                                <span style={{ fontSize: '3rem', fontWeight: 700 }}>{plan.price}</span>
                                <span style={{ color: 'var(--color-text-muted)', marginLeft: '4px' }}>{plan.period}</span>
                            </div>

                            <ul style={{ marginBottom: '32px' }}>
                                {plan.features.map((feature, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', color: 'var(--color-text-muted)' }}>
                                        <Check size={18} color="var(--color-primary)" style={{ marginRight: '10px' }} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="#contact" className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }}>
                                Choose {plan.name}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
