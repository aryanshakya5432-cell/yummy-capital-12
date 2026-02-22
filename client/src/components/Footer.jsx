import React from 'react';
import { Flame, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Flame size={16} className="text-primary" />
            </div>
            <span className="font-display font-bold text-lg">Yummy <span className="text-accent">Capital</span></span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Your favorite food, delivered fast. Bringing restaurant quality to your doorstep.
          </p>
          <div className="flex gap-3 mt-4">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 bg-grayDark rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            {['Home', 'Menu', 'About Us', 'Blog', 'Careers'].map(link => (
              <li key={link}><a href="#" className="hover:text-accent transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-display font-bold text-white mb-4">Categories</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            {['Biryani', 'Pizza', 'Burgers', 'Chinese', 'Desserts'].map(cat => (
              <li key={cat}><a href="#" className="hover:text-accent transition-colors">{cat}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li className="flex items-center gap-2"><Mail size={14} className="text-accent" /> hello@yummycapital.com</li>
            <li className="flex items-center gap-2"><Phone size={14} className="text-accent" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><MapPin size={14} className="text-accent" /> Connaught Place, Delhi</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-gray-600 text-sm">
        © 2024 Yummy Capital. All rights reserved. Made with ❤️ for food lovers.
      </div>
    </footer>
  );
}
