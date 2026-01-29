'use client';

import { motion } from 'framer-motion';
import { HelpCircle, Clock, Package, Shield, Truck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How long does certification take?',
    answer: `The certification process typically takes 3-5 business days from the time we receive your gemstone. This timeline allows our expert gemologists to conduct thorough testing and analysis. For express service, we offer 24-hour certification at an additional fee. You will receive email notifications at each stage of the certification process, keeping you informed throughout.`,
    icon: Clock,
  },
  {
    question: 'How to send my gemstone?',
    answer: `Sending your gemstone to us is simple and secure. First, complete our online submission form with details about your gemstone. Once you receive your unique submission ID, carefully package your gemstone in protective materials. Include the submission ID in your package and send it via any reputable courier service to our address: No 35, 3120 Lane, Beadonpura, Karol Bagh, New Delhi, Delhi 110005. We recommend using tracking services and insuring your package for its full value.`,
    icon: Package,
  },
  {
    question: 'What tests are included?',
    answer: `Our comprehensive certification includes multiple advanced tests performed by certified gemologists. These include: 1) Visual inspection under 10x-30x magnification, 2) Refractive index testing to determine gemstone identity, 3) Specific gravity measurements, 4) Spectroscopic analysis for detailed chemical composition, 5) Fluorescence testing under UV light, 6) Treatment detection tests, 7) Color grading using master stones, 8) Carat weight measurement on calibrated scales. Your certificate will detail all findings with photographic documentation.`,
    icon: Shield,
  },
  {
    question: 'Is courier insured?',
    answer: `Yes! We take the safety of your precious gemstones seriously. All outbound shipments are fully insured for the full value of your gemstone. We use premium courier services with proven track records for handling high-value items. You will receive tracking information immediately upon dispatch, allowing you to monitor your gemstone's journey back to you. For high-value items over ₹1,00,000, we use armored transport services for enhanced security.`,
    icon: Truck,
  },
  {
    question: 'Can I track my certificate?',
    answer: `Absolutely! You can track your certificate through our online portal 24/7. Simply enter your unique submission ID on our verification page to view real-time status updates. The tracking system shows: receipt confirmation, current testing stage, quality review status, and dispatch information. You will also receive SMS and email notifications at key milestones. For personalized updates, our customer service team is available during business hours to provide detailed progress reports.`,
    icon: HelpCircle,
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-secondary/30 to-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="mb-8 flex justify-center">
              <div className="bg-gradient-to-br from-primary to-accent p-6 rounded-3xl shadow-premium-lg">
                <HelpCircle className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about gemstone certification, testing processes, and services
            </p>
          </motion.div>
        </div>

        {/* Background Decorative Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[20%] left-[10%] w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-[20%] right-[10%] w-64 h-64 md:w-80 md:h-80 bg-accent/10 rounded-full blur-3xl"
        />
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="glass-card rounded-3xl shadow-premium p-8 md:p-12">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => {
                  const Icon = faq.icon;
                  return (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="border-0 bg-background/50 rounded-2xl overflow-hidden"
                    >
                      <AccordionTrigger className="group px-6 py-5 hover:no-underline [&[data-state=open]:bg-primary/5 transition-all duration-300">
                        <div className="flex items-start gap-4 w-full text-left">
                          <div className="flex-shrink-0 mt-1">
                            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-3">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <motion.h3
                              className="text-lg md:text-xl font-semibold text-primary leading-tight"
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              {faq.question}
                            </motion.h3>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="pt-2 text-base md:text-lg text-muted-foreground leading-relaxed pl-16"
                        >
                          {faq.answer}
                        </motion.div>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </Card>

            {/* Additional Help Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-12 text-center"
            >
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 md:p-12 border border-primary/10">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                  Still Have Questions?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our expert team is here to help! Feel free to reach out if you have any specific queries about our services or need personalized guidance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-3 px-6 rounded-full transition-all duration-300 hover:shadow-premium hover:scale-105"
                  >
                    Contact Us
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-primary/5 font-medium py-3 px-6 rounded-full transition-all duration-300 hover:shadow-premium border-2 border-primary/20 hover:border-primary/40 hover:scale-105"
                  >
                    View Our Services
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
