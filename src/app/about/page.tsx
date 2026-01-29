'use client';

import { motion } from 'framer-motion';
import { Award, Users, Globe, Clock, Target, Gem, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const milestones = [
  { year: '2008', title: 'Foundation', description: 'IGC Lab established as a premier gemological laboratory' },
  { year: '2012', title: 'Industry Recognition', description: 'Expanded gemstone testing and certification services' },
  { year: '2016', title: 'Advanced Technology', description: 'Adopted cutting-edge gemstone detection systems' },
  { year: '2020', title: 'Trusted Partner', description: 'Serving jewelers, exporters, and retailers worldwide' },
  { year: '2024', title: 'Leadership', description: 'Recognized as a trusted global gemology partner' },
];

const stats = [
  { icon: Gem, value: '12+', label: 'Years Experience' },
  { icon: Globe, value: '65K+', label: 'Certificates Issued' },
  { icon: Users, value: '25+', label: 'Expert Gemologists' },
  { icon: Award, value: '99%', label: 'Client Satisfaction' },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6">
              About GEM CERT
            </h1>
            <p className="text-xl text-muted-foreground">
              Your trusted partner in gemstone certification and identification
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-primary mb-6">Company Profile</h2>
              <p className="text-muted-foreground mb-4">
                At IGC Lab's, we are committed to excellence in gemstone analysis and certification.
                As a premier gemological laboratory, we specialize in the testing, grading, and
                authentication of diamonds, colored gemstones, and jewelry.
              </p>

              <p className="text-muted-foreground mb-4">
                Our team of highly trained gemologists utilizes advanced technology and industry-approved
                methodologies to provide precise and reliable results. Our facility detects treatments,
                synthetic origins, and gemstone quality parameters.
              </p>

              <p className="text-muted-foreground">
                Whether you need diamond grading, gemstone identification, or authenticity verification,
                IGC Lab's is your trusted gemology partner.
              </p>

              <p className="text-muted-foreground mt-4">
                <strong>Location:</strong> Building No 3120, Lane No 35 Bedaonpura Karolbagh Delhi - 110005<br/>
                <strong>Contact:</strong> 9953070803 , 8010019074<br/>
                <strong>Email:</strong> Igcgemcenter@gmail.com<br/>
                <strong>Website:</strong> internationalgemologicalcenter.com
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="glass-card p-12 rounded-3xl text-center">
                <Gem className="w-32 h-32 text-primary mx-auto mb-6 animate-float" />
                <p className="text-2xl font-bold text-gradient">
                  Expertise. Precision. Trust.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-card text-center p-6">
                  <CardContent className="p-0">
                    <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                    <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            <Card className="glass-card p-8">
              <CardContent className="p-0">
                <Target className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide accurate, reliable, and trustworthy gemstone certification services
                  that empower clients to make informed decisions with confidence.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card p-8">
              <CardContent className="p-0">
                <Award className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the global leader in gemstone certification, setting the standard for accuracy,
                  reliability, and customer trust worldwide.
                </p>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground">What defines our commitment</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: 'Integrity', desc: 'Honest and ethical in all our dealings' },
              { icon: Award, title: 'Excellence', desc: 'Committed to the highest quality standards' },
              { icon: Users, title: 'Expertise', desc: 'Skilled professionals you can trust' },
              { icon: Clock, title: 'Efficiency', desc: 'Timely and reliable service delivery' },
            ].map((value, index) => (
              <motion.div key={index} transition={{ delay: index * 0.1 }}>
                <Card className="glass-card text-center p-8 h-full">
                  <CardContent className="p-0">
                    <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
