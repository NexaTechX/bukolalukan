import React from 'react';
import { Heart, Mail, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';

const Footer = () => {
  const navigationLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#offers" },
    { label: "Events", href: "#events" },
    { label: "Media", href: "#media" },
    { label: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-transparent border-t border-white/20">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl font-bold mb-2 text-white">
                  MIND <span className="text-yellow-400">Affirmation</span> Queen
                </h3>
                <p className="text-white text-lg">Words Create Worlds</p>
              </div>
              <p className="text-white leading-relaxed mb-6 max-w-md">
                Transforming lives through the power of intentional words and mindset work. 
                Join thousands who have discovered that the right affirmations change everything.
              </p>
              <div className="flex items-center gap-2 bg-yellow-400/20 text-yellow-300 px-4 py-2 rounded-full text-sm font-medium inline-flex">
                <Heart className="w-4 h-4" />
                Designed with love for transformation
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
              <nav className="space-y-3">
                {navigationLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToSection(link.href)}
                    className="block text-white hover:text-yellow-400 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Connect</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-yellow-400" />
                  <div>
                    <p className="text-white">hello@affirmationqueen.com</p>
                  </div>
                </div>
                <div>
                  <p className="text-white mb-3">Follow the journey:</p>
                  <div className="flex gap-3">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          aria-label={social.label}
                          className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-purple-900 transition-all"
                        >
                          <Icon className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center mb-12 border border-white/20">
            <h3 className="text-2xl font-bold mb-4 text-white">Stay Inspired Daily</h3>
            <p className="text-white mb-6 max-w-2xl mx-auto">
              Get powerful affirmations and mindset tips delivered to your inbox. 
              Join our community of transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl text-purple-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="bg-yellow-400 text-purple-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 hover:shadow-lg transition-all whitespace-nowrap">
                Join Community
              </button>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white text-sm">
              © 2025 MIND Affirmation Queen. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;