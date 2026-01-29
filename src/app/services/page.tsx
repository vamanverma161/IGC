'use client';

import { motion } from 'framer-motion';
import { Gem, Zap, Microscope, Truck, FileText, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Gem,
    title: 'Diamond Sorting',
    description: 'Professional diamond sorting and grading services using advanced techniques and equipment for accurate classification.',
    features: ['Precision Sorting', 'Advanced Equipment', 'Quality Classification'],
  },
  {
    icon: Gem,
    title: 'Gems and Jewellery Certification',
    description: 'Comprehensive certification services for all types of gems and jewellery, ensuring authenticity and quality.',
    features: ['Authenticity Verification', 'Quality Reports', 'Official Certification'],
  },
  {
    icon: Gem,
    title: 'CVD , HPHT & Labgrown Diamonds Testing',
    description: 'Advanced testing is performed to accurately identify whether a diamond is natural, CVD-grown, or HPHT-treated using modern gemological instruments.',
    features: ['CVD Detection', 'HPHT Testing', 'Labgrown Identification'],
  },
  {
    icon: FileText,
    title: 'Gemstone Certification',
    description: 'Comprehensive gemstone certification with detailed analysis and official reports for all types of precious and semi-precious stones.',
    features: ['Detailed Reports', 'Stone Authentication', 'Quality Analysis'],
  },
  {
    icon: Zap,
    title: 'Lab-Grown Testing',
    description: 'Advanced testing to identify and certify laboratory-grown diamonds and gemstones with complete disclosure.',
    features: ['Synthetic Detection', 'Labgrown Verification', 'Transparency Reports'],
  },
  {
    icon: Zap,
    title: 'Uncut Diamond & Polki Certification',
    description: 'This certification verifies the authenticity and natural origin of uncut diamonds and traditional Polki diamonds. It helps determine quality, structure, and genuineness while preserving their original form and cultural value.',
    features: ['Uncut Diamond Analysis', 'Polki Certification', 'Natural Origin Verification'],
  },
  {
    icon: Truck,
    title: 'Mobile Lab Service',
    description: 'On-site gemological services for businesses and collectors requiring convenient, professional certification at your location.',
    features: ['On-site Testing', 'Business Services', 'Fast Processing'],
  },
  {
    icon: Microscope,
    title: 'Advanced Analysis',
    description: 'State-of-the-art analytical services using spectroscopy, microscopy, and other advanced gemological instruments.',
    features: ['Spectroscopy', 'Microscopy', 'High Accuracy'],
  },
  {
    icon: Microscope,
    title: 'DIAMOND PLOTTING',
    description: 'Diamond plotting is the process of mapping a diamond’s internal and external characteristics, such as inclusions and blemishes, to identify its unique structure. This detailed analysis helps in grading, authentication, and maintaining the diamond’s identity.',
    features: ['Inclusion Mapping', 'Structure Identification', 'Grading Support'],
  },
  {
    icon: Shield,
    title: 'Verification Services',
    description: 'Independent verification of existing certificates and expert opinions for buyers and sellers in the gemstone market.',
    features: ['Certificate Verification', 'Expert Validation', 'Buyer Protection'],
  },
  {
    icon: Shield,
    title: 'Gemstone Certification',
    description: 'Comprehensive gemstone certification with detailed analysis and official reports for all types of precious and semi-precious stones.',
    features: ['Precious Stones', 'Semi-Precious Stones', 'Detailed Lab Reports'],
  },
];

const process = [
  { step: '01', title: 'Submission', description: 'Submit your gemstone to our laboratory' },
  { step: '02', title: 'Analysis', description: 'Comprehensive examination by expert gemologists' },
  { step: '03', title: 'Verification', description: 'Quality review and double-check procedures' },
  { step: '04', title: 'Certification', description: 'Issue of official certificate with full report' },
];

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-16">

      {/* HERO */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground">
              Professional gemological services tailored to meet your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-card h-full p-8 hover:shadow-premium-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-4">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Process</h2>
            <p className="text-xl text-muted-foreground">How we certify your gemstones</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                <Card className="glass-card text-center p-6 h-full">
                  <CardContent className="p-0">
                    <div className="text-5xl font-bold text-primary/20 mb-4">{item.step}</div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="max-w-3xl mx-auto glass-card p-12 rounded-3xl">
            <h2 className="text-4xl font-bold text-gradient mb-6">
              Ready to Certify Your Gems?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Submit your gemstones today and receive professional certification from our expert gemologists.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Contact Us
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/5">
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
