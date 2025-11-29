import React from 'react';
import { BrainCircuit, Linkedin, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-bg-alt)', padding: '60px 0 30px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px', marginBottom: '40px' }}>

                    <div style={{ maxWidth: '300px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-white)', marginBottom: '20px' }}>
                            <BrainCircuit color="var(--color-primary)" size={32} />
                            <span>Bluemind Automations<span style={{ color: 'var(--color-accent)' }}>.</span></span>
                        </div>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                            Smart Automation for Modern Businesses.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Company</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--color-text-muted)' }}>
                            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                            <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Legal</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--color-text-muted)' }}>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Connect</h4>
                        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                            <a href="#" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'white', transition: 'background 0.3s' }}><Linkedin size={20} /></a>
                            <a href="#" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'white', transition: 'background 0.3s' }}><Twitter size={20} /></a>
                            <a href="#" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'white', transition: 'background 0.3s' }}><Instagram size={20} /></a>
                        </div>
                        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '8px 16px' }}>
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '30px', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    &copy; 2025 Bluemind Automations. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
