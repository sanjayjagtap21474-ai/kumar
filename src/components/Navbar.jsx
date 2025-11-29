import React, { useState, useEffect } from 'react';
import { Menu, X, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'Portfolio', href: '#portfolio' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-opacity-90 backdrop-blur-md py-4 shadow-lg' : 'py-6'}`}
            style={{
                backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.9)' : 'transparent',
                top: 0, left: 0, right: 0
            }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-white)' }}>
                    <BrainCircuit color="var(--color-primary)" size={32} />
                    <span>Bluemind Automations<span style={{ color: 'var(--color-accent)' }}>.</span></span>
                </a>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'none', gap: '30px', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} style={{ color: 'var(--color-text)', fontWeight: 500, transition: 'color 0.3s' }}
                            onMouseOver={(e) => e.target.style.color = 'var(--color-primary)'}
                            onMouseOut={(e) => e.target.style.color = 'var(--color-text)'}>
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" className="btn btn-primary">Get Audit</a>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ color: 'var(--color-white)' }}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            backgroundColor: 'var(--color-bg-alt)',
                            overflow: 'hidden',
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            width: '100%',
                            borderBottom: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <div className="container" style={{ display: 'flex', flexDirection: 'column', padding: '20px 0', gap: '20px' }}>
                            {navLinks.map((link) => (
                                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}
                                    style={{ color: 'var(--color-text)', fontSize: '1.1rem', fontWeight: 500 }}>
                                    {link.name}
                                </a>
                            ))}
                            <a href="#contact" className="btn btn-primary" onClick={() => setIsOpen(false)} style={{ textAlign: 'center' }}>
                                Get a Free Audit
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
