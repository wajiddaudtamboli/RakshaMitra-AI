'use client';

import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Download, Heart, Shield, Users, AlertTriangle, Globe } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    quickLinks: [
      { name: 'Home', href: '/' },
      { name: 'Emergency Request', href: '/userdashboard' },
      { name: 'Volunteer Login', href: '/login' },
      { name: 'Disaster Map', href: '/maps' },
      { name: 'AI Chat', href: '/ai' },
      { name: 'Weather Updates', href: '/chat' },
      { name: 'About Us', href: '#about' },
      { name: 'Contact', href: '#contact' }
    ],
    services: [
      { name: 'Emergency Response', href: '/userdashboard' },
      { name: 'Volunteer Coordination', href: '/volunteersdashboard' },
      { name: 'Real-time Mapping', href: '/maps' },
      { name: 'AI Damage Assessment', href: '/ai' },
      { name: 'Weather Monitoring', href: '/chat' },
      { name: 'SMS Alerts', href: '/userdashboard' }
    ],
    resources: [
      { name: 'Emergency Guidelines', href: '/userdashboard' },
      { name: 'Volunteer Training', href: '/volunteersdashboard' },
      { name: 'Safety Protocols', href: '/userdashboard' },
      { name: 'Disaster Preparedness', href: '/userdashboard' }
    ]
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/wajid-daud-tamboli-3217b031a' },
    { name: 'Email', icon: Mail, href: 'mailto:wajiddaudtamboli123@gmail.com' },
    { name: 'Website', icon: Globe, href: 'https://rakshamitra.ai' }
  ];

  const handleEmergencyContact = () => {
    const message = "Hi! I need emergency assistance through RakshaMitra AI platform.";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9667033839?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const scrollToSection = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <>
      <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-foreground dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
        </div>

        {/* Emergency Contact Section */}
        <div className="border-b border-white/10 relative z-10">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
                Emergency Response Ready
              </h3>
              <p className="text-muted-foreground mb-6 text-lg">
                Get instant emergency assistance and real-time disaster updates
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email for alerts"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition-all duration-300"
                />
                <button 
                  onClick={handleEmergencyContact}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg font-semibold text-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Emergency Contact
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
                RakshaMitra AI
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                AI-Powered Disaster Relief Coordination System. Real-time coordination between victims, volunteers, and authorities through intelligent mapping and secure communication.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-300">
                  <Phone className="text-green-400 h-5 w-5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Emergency Hotline:</p>
                    <p className="font-semibold text-foreground">+91 9667033839</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-300">
                  <Mail className="text-green-400 h-5 w-5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Support Email:</p>
                    <p className="font-semibold text-foreground">wajiddaudtamboli123@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-300">
                  <MapPin className="text-green-400 h-5 w-5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Headquarters:</p>
                    <p className="font-semibold text-foreground">N.K. Orchid College of Engg & Tech, Solapur, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-foreground border-b border-green-400/30 pb-2">Quick Links</h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-foreground hover:text-green-400 transition-colors duration-300 text-left hover:translate-x-1 transform transition-transform"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-foreground border-b border-green-400/30 pb-2">Our Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-foreground hover:text-green-400 transition-colors duration-300 text-left hover:translate-x-1 transform transition-transform"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-foreground border-b border-green-400/30 pb-2">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-foreground hover:text-green-400 transition-colors duration-300 text-left flex items-center gap-2 hover:translate-x-1 transform transition-transform"
                    >
                      {link.name === 'Emergency Guidelines' && <AlertTriangle className="h-4 w-4" />}
                      {link.name === 'Volunteer Training' && <Users className="h-4 w-4" />}
                      {link.name === 'Safety Protocols' && <Shield className="h-4 w-4" />}
                      {link.name === 'Disaster Preparedness' && <Download className="h-4 w-4" />}
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="border-t border-white/10 pt-8 mt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <div className="flex space-x-6 mb-4 sm:mb-0">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className="text-foreground hover:text-green-400 hover:scale-110 transition-all duration-300 p-2 rounded-full hover:bg-white/10"
                      title={social.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IconComponent className="h-6 w-6" />
                    </a>
                  );
                })}
              </div>
              
              <div className="text-center sm:text-right">
                <p className="text-foreground text-sm">
                  © 2025 <span className="font-bold text-foreground">RakshaMitra AI</span>. All rights reserved.
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  AI-Powered Disaster Relief Coordination System
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Credit */}
        <div className="border-t border-white/10 relative z-10">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                Made with <Heart className="inline h-4 w-4 text-red-400 animate-pulse" /> by{' '}
                <span className="font-semibold bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent">
                  Team Synergy
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-foreground p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-50"
          aria-label="Back to top"
        >
          ↑
        </button>
      </footer>
    </>
  );
};

export default Footer; 