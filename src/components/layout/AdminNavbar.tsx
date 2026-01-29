'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut, Shield, LogOut as LogoutIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

export default function AdminNavbar() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [adminName, setAdminName] = useState('Admin');

  // Load admin name only after component mounts to prevent hydration mismatch
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setMounted(true);
      try {
        const adminData = localStorage.getItem('admin');
        if (adminData) {
          const admin = JSON.parse(adminData);
          setAdminName(admin.name || 'Admin');
        }
      } catch (error) {
        console.error('Error parsing admin data:', error);
        setAdminName('Admin');
      }
    });

    return () => cancelAnimationFrame(timer);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // Call logout API to clear cookie
      await fetch('/api/auth/logout', {
        method: 'POST',
      });

      // Clear all localStorage data
      localStorage.removeItem('adminToken');
      localStorage.removeItem('admin');

      toast({
        title: 'Logged Out Successfully',
        description: 'You have been logged out of the admin panel.',
      });

      // Redirect to login page with a short delay for smooth transition
      setTimeout(() => {
        router.push('/admin/login');
      }, 300);
    } catch (error) {
      toast({
        title: 'Logout Error',
        description: 'An error occurred during logout. Please try again.',
        variant: 'destructive',
      });
      setIsLoggingOut(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-primary/10 shadow-premium"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Side: Admin Name */}
          <div className="flex items-center space-x-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-2.5"
            >
              <div className="bg-gradient-to-br from-primary/20 to-primary/10 p-2.5 rounded-lg shadow-sm">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <motion.h1
                  className="text-lg font-semibold text-foreground leading-tight"
                  whileHover={{ color: 'rgb(71, 58, 43)' }}
                  transition={{ duration: 0.2 }}
                >
                  Admin Dashboard
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="text-xs text-muted-foreground/70 font-medium tracking-wide uppercase"
                >
                  {mounted ? adminName : 'Loading...'}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Logout Button */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/95 hover:to-primary/85 shadow-premium hover:shadow-premium-lg transition-all duration-300 border-2 border-primary/30"
              aria-label="Logout from admin panel"
            >
              <span className="relative z-10 flex items-center space-x-2">
                {isLoggingOut ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4"
                    >
                      <LogoutIcon className="w-full h-full" />
                    </motion.div>
                    <span className="font-medium">Logging out...</span>
                  </>
                ) : (
                  <>
                    <LogOut className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="font-medium tracking-wide">Logout</span>
                  </>
                )}
              </span>
              {/* Hover Effect Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}
