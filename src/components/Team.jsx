import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github } from 'lucide-react';

const team = [
    {
        name: 'Alex Morgan',
        role: 'Founder & AI Architect',
        bio: 'Former Google engineer with a passion for democratizing AI for small businesses.',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400'
    },
    {
        name: 'Sarah Chen',
        role: 'Lead Automation Specialist',
        bio: 'Expert in Zapier, Make, and Python scripting. She connects the unconnected.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400'
    },
    {
        name: 'David Kim',
        role: 'Data Scientist',
        bio: 'Turns messy data into clear, actionable insights using advanced ML models.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400'
    }
];

const Team = () => {
    return (
        <section id="team" className="section" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2>Meet the Minds</h2>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        A team of engineers, strategists, and problem solvers dedicated to your success.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ textAlign: 'center' }}
                        >
                            <div style={{
                                width: '180px',
                                height: '180px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                margin: '0 auto 24px auto',
                                border: '4px solid var(--color-bg)',
                                boxShadow: '0 0 0 2px var(--color-primary)'
                            }}>
                                <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>

                            <h3 style={{ marginBottom: '4px' }}>{member.name}</h3>
                            <p style={{ color: 'var(--color-primary)', fontWeight: 600, marginBottom: '12px' }}>{member.role}</p>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '20px' }}>{member.bio}</p>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                                <a href="#" style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#0077b5'} onMouseOut={(e) => e.target.style.color = 'var(--color-text-muted)'}><Linkedin size={20} /></a>
                                <a href="#" style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#1da1f2'} onMouseOut={(e) => e.target.style.color = 'var(--color-text-muted)'}><Twitter size={20} /></a>
                                <a href="#" style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'var(--color-text-muted)'}><Github size={20} /></a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
