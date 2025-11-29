import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Zap, BarChart } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '80px',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(10, 15, 28, 0) 70%)',
                borderRadius: '50%',
                zIndex: -1
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-5%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(10, 15, 28, 0) 70%)',
                borderRadius: '50%',
                zIndex: -1
            }} />

            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        background: 'rgba(0, 102, 255, 0.1)',
                        borderRadius: '20px',
                        color: 'var(--color-primary)',
                        marginBottom: '24px',
                        fontSize: '0.9rem',
                        fontWeight: 600
                    }}>
                        <Zap size={16} />
                        <span>Smart Automation for Modern Businesses</span>
                    </div>

                    <h1 style={{ marginBottom: '24px' }}>
                        Automate Your Business With<br />
                        <span style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', backgroundImage: 'linear-gradient(to right, var(--color-primary), var(--color-accent))' }}>
                            Smart AI-Driven Solutions.
                        </span>
                    </h1>

                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '40px', maxWidth: '540px' }}>
                        Bluemind Automations builds custom AI workflows, chatbots, and analytics systems that empower your business to grow without the growing pains.
                    </p>

                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <a href="#contact" className="btn btn-primary">
                            Get Started <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </a>
                        <a href="#portfolio" className="btn btn-outline">
                            View Our Work
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
                    className="hero-image"
                >
                    {/* Abstract UI Representation */}
                    <div style={{
                        width: '100%',
                        maxWidth: '500px',
                        aspectRatio: '1/1',
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
                        borderRadius: '24px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(10px)',
                        position: 'relative',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                    }}>
                        {/* Floating Icons */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            style={{ position: 'absolute', top: '20%', left: '-10%', padding: '20px', background: 'var(--color-bg-alt)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
                        >
                            <Bot size={40} color="var(--color-accent)" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            style={{ position: 'absolute', bottom: '20%', right: '-5%', padding: '20px', background: 'var(--color-bg-alt)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
                        >
                            <BarChart size={40} color="var(--color-primary)" />
                        </motion.div>

                        {/* Central Node */}
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '120px', height: '120px', borderRadius: '50%', background: 'radial-gradient(circle, var(--color-primary), var(--color-primary-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px var(--color-primary)' }}>
                            <Zap size={60} color="white" />
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
        @media (max-width: 968px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          .hero-image { display: none !important; }
          h1 { font-size: 2.5rem; }
          p { margin: 0 auto 40px auto; }
          div[style*="display: flex"] { justify-content: center; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
