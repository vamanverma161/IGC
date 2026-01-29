'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gem, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/contexts/SidebarContext';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gemology', href: '/gemology' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Verify Certificate', href: '/gem-identification' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Blogs', href: '/vlogs' },
  { name: 'Sample Certificates', href: '/sample-certificates' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { isOpen, toggleSidebar } = useSidebar();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-premium' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="bg-primary text-primary-foreground p-2 rounded-lg"
            >
              <Gem className="w-6 h-6" />
            </motion.div>
            <span className="text-xl font-bold text-gradient group-hover:scale-105 transition-transform">
              IGC
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden sm:hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  className="text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all duration-300"
                >
                  {item.name}
                </Button>
              </Link>
            ))}
          </div>

          {/* Sidebar Toggle Button - Shows when navigation is hidden (mobile/tablet), hides when navigation is visible (desktop) */}
          <motion.button
            onClick={toggleSidebar}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden max-lg:inline-flex bg-gradient-to-br from-primary to-accent text-primary-foreground p-3 rounded-full shadow-premium hover:shadow-premium-lg transition-all duration-300 relative"
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Menu className="w-6 h-6" />
            </motion.div>

            {/* Active indicator dot */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: isOpen ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-accent"
            />
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
}
