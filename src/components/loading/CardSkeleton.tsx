'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

export default function CardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full"
    >
      <Card className="glass-card">
        <CardContent className="p-6">
          {/* Icon Skeleton */}
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-14 h-14 bg-primary/10 rounded-lg mb-6"
          />

          {/* Title Skeleton */}
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.2,
            }}
            className="h-6 bg-primary/10 rounded mb-2 w-3/4"
          />

          {/* Description Skeleton */}
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.3,
            }}
            className="space-y-2"
          >
            <div className="h-4 bg-primary/5 rounded w-full" />
            <div className="h-4 bg-primary/5 rounded w-5/6" />
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
