'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: 'https://www.facebook.com/profile.php?id=61584611475647', label: 'Facebook' },
    { icon: <Twitter className="w-5 h-5" />, href: 'https://x.com/conphak', label: 'Twitter' },
    { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/conphak/', label: 'Instagram' },
    
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup submitted');
  };

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-red-600">Conphak</h3>
            <p className="text-gray-400 text-sm mb-2">Kwale County, Kenya</p>
            <p className="text-gray-400 text-sm mb-2">countygovernmentplhiv@gmail.com</p>
            <p className="text-gray-400 text-sm">+254 746 698 058</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { path: '/about', label: 'About Us' },
                { path: '/projects', label: 'Projects' },
                { path: '/contact', label: 'Contact' },
                { path: '/donate', label: 'Donate' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.path}
                    className="text-gray-400 hover:text-red-500 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media + Map */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
              Follow Us
            </h4>

            {/* Social Icons */}
            <div className="flex gap-4 mb-4">
              {socialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  aria-label={link.label}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  {link.icon}
                </a>
              ))}
            </div>

            {/* Small Map */}
            <div className="w-full h-[140px] rounded-lg overflow-hidden border border-gray-800">
              <iframe
                src="https://www.google.com/maps?q=Kwale%20County%2C%20Kenya&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale"
              />
            </div>

            <p className="text-xs text-gray-400 mt-2">
              Operating across Kwale County
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
              Newsletter
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to receive updates from us.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white text-sm"
              />
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
          © 2026 Conphak. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
