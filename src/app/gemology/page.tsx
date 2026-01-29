'use client';

import { motion } from 'framer-motion';
import {
  Microscope, Sparkles, Globe, Shield, Flame, ChevronRight,
  Beaker, Diamond, Gem, Scale, Eye, Layers
} from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

const gemologyFields = [
  {
    icon: Microscope,
    title: 'Gem Identification',
    description: 'Determining gemstone type through scientific testing',
    items: [
      'Refractive Index measurement',
      'Specific Gravity testing',
      'Spectroscopy analysis',
      'Microscopic inclusion examination',
      'Fluorescence testing',
    ],
  },
  {
    icon: Scale,
    title: 'Grading Systems',
    description: 'International standards for gemstone quality',
    items: [
      '4Cs of Diamonds (Cut, Color, Clarity, Carat)',
      'Color grading for colored stones',
      'Clarity assessment',
      'Cut quality evaluation',
      'Proportion & symmetry testing',
    ],
  },
  {
    icon: Layers,
    title: 'Gem Formation',
    description: 'Natural geological gemstone formation',
    items: [
      'Crystallization in Earth’s crust',
      'Metamorphic transformations',
      'Igneous gem formation',
      'Sedimentary gem deposits',
      'Millions of years formation timeline',
    ],
  },
  {
    icon: Globe,
    title: 'Origin Determination',
    description: 'Tracing gemstones to mining sources',
    items: [
      'Geographic origin analysis',
      'Chemical fingerprinting',
      'Trace element detection',
      'Spectroscopic signatures',
      'Local inclusion patterns',
    ],
  },
  {
    icon: Flame,
    title: 'Treatment Detection',
    description: 'Identifying gemstone enhancements',
    items: [
      'Heat treatment detection',
      'Diffusion treatment analysis',
      'Fracture filling detection',
      'Irradiation effects',
      'Surface coating identification',
    ],
  },
  {
    icon: Beaker,
    title: 'Laboratory Instruments',
    description: 'Advanced gemology equipment',
    items: [
      'Refractometers',
      'Gem microscopes',
      'Polariscopes',
      'Spectrometers',
      'Specific gravity balances',
    ],
  },
];

const sections = [
  {
    title: 'What is Gemology?',
    icon: Gem,
    content:
      'Gemology is the science dealing with natural and artificial gemstone materials. It is classified as a branch of mineralogy and focuses on gemstone identification, grading, and authenticity verification using scientific testing.',
  },
  {
    title: 'Gemstone Identification',
    icon: Eye,
    content:
      'Gemstone identification involves refractometers, microscopes, spectroscopes, hardness testing, and specific gravity analysis to distinguish natural, synthetic, and treated gemstones.',
  },
  {
    title: 'The Four C’s of Diamonds',
    icon: Diamond,
    content:
      'The Four C’s define diamond quality: Cut (light reflection), Color (D to Z scale), Clarity (internal and external flaws), and Carat Weight (size). Cut is the most critical factor for brilliance.',
    items: [
      { name: 'Cut', description: 'Light performance & brilliance', value: 'Excellent to Poor' },
      { name: 'Color', description: 'Color grading scale', value: 'D to Z' },
      { name: 'Clarity', description: 'Inclusion grading', value: 'Flawless to I3' },
      { name: 'Carat Weight', description: 'Diamond size measure', value: '0.01 to 5.00+ carats' },
    ],
  },
  {
    title: 'Natural vs Lab-Grown Gemstones',
    icon: Layers,
    content:
      'Natural gemstones form over millions of years in the Earth, while lab-grown gemstones are chemically identical but created in controlled environments. Advanced spectroscopy distinguishes them.',
  },
  {
    title: 'Gemstone Treatments',
    icon: Sparkles,
    content:
      'Common gemstone treatments include heat treatment, irradiation, diffusion, dyeing, and fracture filling. Ethical gemology requires full disclosure of all enhancements.',
  },
  {
    title: 'Gemstone Origins and Sources',
    icon: Globe,
    content:
      'Gemstones are sourced worldwide. Burma produces premium rubies, Colombia emeralds, and South Africa diamonds. Origin affects gemstone value and desirability.',
  },
];

const stats = [
  { value: '12+', label: 'Years of Experience' },
  { value: '65K+', label: 'Gems Certified' },
  { value: '20+', label: 'Jewellery Brands' },
  { value: '99.9%', label: 'Accuracy Rate' },
];

export default function GemologyPage() {
  return (
    <div className="min-h-screen">

      {/* HERO */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary/40 to-background">

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto text-center z-10 px-6">

          <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity }} className="inline-flex w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-2xl mb-8 justify-center items-center">
            <Microscope className="w-12 h-12 text-primary-foreground" />
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6">Gemology</h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Understanding the Science of Gemstones
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="glass-card p-6 min-w-[140px] text-center">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section className="py-20">
        <div className="container mx-auto text-center px-6">

          <Card className="glass-card p-10 max-w-4xl mx-auto">
            <Gem className="w-16 h-16 text-primary mx-auto mb-6" />

            <h2 className="text-4xl font-bold text-gradient mb-6">
              Gemology – The Science of Gemstones
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Gemology is the scientific study of gemstones, focusing on their properties, origins, classifications, and identification methods. It ensures accurate gemstone authentication, grading, and ethical trade.
            </p>
          </Card>

        </div>
      </section>

      {/* FIELDS */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto grid md:grid-cols-3 gap-6 px-6">

          {gemologyFields.map((field, i) => (
            <Card key={i} className="glass-card p-6">
              <CardContent>
                <field.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">{field.title}</h3>
                <p className="text-muted-foreground mb-4">{field.description}</p>

                <ul className="space-y-2">
                  {field.items.map((item, j) => (
                    <li key={j} className="text-sm text-muted-foreground">• {item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}

        </div>
      </section>

      {/* DETAIL SECTIONS */}
      <section className="py-20">
        <div className="container mx-auto px-6">

          {sections.map((sec, i) => (
            <Card key={i} className="glass-card mb-12 p-10">

              <div className="flex gap-6 mb-6">
                <sec.icon className="w-12 h-12 text-primary" />

                <div>
                  <h2 className="text-3xl font-bold text-gradient mb-3">{sec.title}</h2>
                  <p className="text-muted-foreground">{sec.content}</p>
                </div>
              </div>

              {sec.items && (
                <div className="grid md:grid-cols-2 gap-4">
                  {sec.items.map((item, k) => (
                    <div key={k} className="glass-card p-5 rounded-xl">
                      <h3 className="font-bold text-primary mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                      <span className="text-xs bg-primary/10 px-3 py-1 rounded-full">{item.value}</span>
                    </div>
                  ))}
                </div>
              )}

            </Card>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent text-center">
        <div className="container mx-auto px-6">

          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Ready to Get Your Gemstone Certified?
          </h2>

          <p className="text-primary-foreground/90 mb-8">
            Contact us today for professional gemological services and gemstone certification.
          </p>

          <div className="flex justify-center gap-4">
            <a href="/contact" className="px-8 py-4 bg-background text-primary font-bold rounded-xl">
              Contact Us
            </a>

            <a href="/services" className="px-8 py-4 bg-background/20 text-white rounded-xl">
              Our Services
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
