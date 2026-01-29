'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Gem, Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2C6.48 2 2 6.26 2 11.76c0 1.95.56 3.77 1.52 5.3L2 22l5.06-1.47A10.07 10.07 0 0012 21.5c5.52 0 10-4.26 10-9.76S17.52 2 12 2z"
        fill="currentColor"
      />
    </svg>
  );
}

const footerLinks = {
  Services: [
    { name: 'Diamond Certification', href: '/services' },
    { name: 'Gemstone Identification', href: '/services' },
    { name: 'Color Grading', href: '/services' },
    { name: 'Custom Reports', href: '/services' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Gemology', href: '/gemology' },
    { name: 'Vlogs', href: '/vlogs' },
    { name: 'Contact', href: '/contact' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'Disclaimer', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/1AzrpwmUW1/' },
  { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/igc__lab?igsh=ZjVuNWh1OW44ZTRz' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <Gem className="w-8 h-8" />
                <span className="text-2xl font-bold">GemCertify</span>
              </Link>

              <p className="text-primary-foreground/70 mb-5 text-sm leading-relaxed">
                The Indian Gems & Jewellery market has always been a benchmark for trade of gold, silver, gems & jewellery and has attracted traders from the world to practice their business in India. The emerging trend of Precious & Semi Precious Gemstones are the new gateway for young traders.
              </p>

              <div className="flex space-x-4 mb-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>

              {/* WhatsApp Button */}
              <Card className="glass-card p-4 mt-3">
                <CardContent className="p-0">
                  <h3 className="font-semibold text-primary mb-2 text-sm">Quick Inquiries</h3>

                  <p className="text-xs text-muted-foreground mb-3">
                    Contact us instantly on WhatsApp.
                  </p>

                  <a
                    href="https://wa.me/919953070803"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full bg-[#25D366] hover:bg-[#20BA5C] text-white font-medium py-2.5 px-3 rounded-md flex items-center justify-center gap-2 text-sm"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      WhatsApp Us
                      <MessageCircle className="w-4 h-4 opacity-80" />
                    </motion.button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-semibold mb-4"
              >
                {title}
              </motion.h3>

              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-2"
              >
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-primary-foreground/20 mt-8 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm"
        >
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5" />
            <span className="text-primary-foreground/70">Igcgemcenter@gmail.com</span>
          </div>

          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5" />
            <span className="text-primary-foreground/70">+911143571032</span>
          </div>

          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5" />
            <span className="text-primary-foreground/70">
              3120 Lane No 35, Beadonpura, Karol Bagh, New Delhi, Delhi 110005
            </span>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-primary-foreground/20 mt-6 pt-6 text-center text-primary-foreground/60 text-sm"
        >
          <p>&copy; {new Date().getFullYear()} GemCertify. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
