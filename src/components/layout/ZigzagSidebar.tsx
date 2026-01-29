'use client';

import { useEffect } from 'react';
import { X, Home, Shield, FileText, Video, Mail, Gem, Beaker, Image as ImageIcon, HelpCircle, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useSidebar } from '@/contexts/SidebarContext';

interface NavItem {
  icon: any;
  label: string;
  href: string;
  description?: string;
}

const navItems: NavItem[] = [
  { icon: Home, label: 'Home', href: '/', description: 'Welcome to our laboratory' },
  { icon: FileText, label: 'About', href: '/about', description: 'Our story & mission' },
  { icon: Gem, label: 'Services', href: '/services', description: 'Certification services' },
  { icon: HelpCircle, label: 'FAQ', href: '/faq', description: 'Common questions' },
  { icon: Shield, label: 'Verify Certificate', href: '/gem-identification', description: 'Check your certificate' },
  { icon: Beaker, label: 'Gemology', href: '/gemology', description: 'Study of gemstones' },
  { icon: MessageCircle, label: 'Reviews', href: '/reviews', description: 'Customer feedback' },
  { icon: Video, label: 'Blogs', href: '/vlogs', description: 'Watch expert videos' },
  { icon: ImageIcon, label: 'Sample Certificates', href: '/sample-certificates', description: 'View certificate samples' },
  { icon: Mail, label: 'Contact', href: '/contact', description: 'Get in touch' },
];

export default function ZigzagSidebar() {
  const { isOpen, closeSidebar } = useSidebar();

  // Close sidebar on route change and ESC key
  useEffect(() => {
    const handleRouteChange = () => closeSidebar();
    window.addEventListener('popstate', handleRouteChange);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSidebar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeSidebar]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop with blur */}
      <div
        onClick={closeSidebar}
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-in-out"
      />

      {/* Sidebar Container - Right Side */}
      <div className="fixed inset-0 z-[51] flex justify-end">
        <div
          className="w-full max-w-[480px] h-full bg-gradient-to-br from-background via-primary/[0.02] to-secondary/[0.02] shadow-2xl border-l border-border flex flex-col"
          style={{
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            opacity: isOpen ? '1' : '0',
            transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
          }}
        >
          {/* Header */}
          <div className="flex-shrink-0 bg-gradient-to-r from-primary/5 to-accent/5 border-b border-border shadow-sm">
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                  <Gem className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-foreground">Menu</h1>
                  <p className="text-xs text-muted-foreground">Navigate to any section</p>
                </div>
              </div>

              <button
                onClick={closeSidebar}
                aria-label="Close menu"
                className="flex items-center justify-center w-9 h-9 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Items - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeSidebar}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/80 hover:shadow-sm transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-center w-9 h-9 bg-background border border-border rounded-md group-hover:border-primary/30 group-hover:bg-primary/5 transition-all">
                      <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="flex-shrink-0 border-t border-border bg-gradient-to-t from-primary/[0.02] to-transparent">
            <div className="p-4">
              <button
                onClick={closeSidebar}
                className="w-full flex items-center justify-center gap-2 p-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium text-sm transition-all hover:shadow-md"
              >
                <X className="w-4 h-4" />
                Close Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
