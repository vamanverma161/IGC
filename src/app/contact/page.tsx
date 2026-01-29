"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Custom WhatsApp Icon Component
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-1.99-.297-.343-.373-.297-.665.298-.376.316-.527.725-.558.678-.021.123-.419.074-.742.197-.864.123-.099-.419-.436-.665-.741-.149-.246-.025-.523.224-.674.592-.149.369-.396.948-.396 1.258 0 .316.025.696.396.864.148.198.371.497.741.965 1.226.198.198.463.471.766.864 1.523.628 1.258 1.485 1.5 2.523.15.644.373 1.284.67 1.928.864.644.674 1.287 1.5 1.928 2.524.349.644.741 1.284 1.066 2.018.643 1.779 1.236 3.645 1.236 5.424 0 4.724-3.625 8.553-8.338 8.553-1.607 0-3.084-.475-4.324-1.287l-2.237 3.486c.397.547.894.823 1.485.823 2.233 0 2.876-2.337 5.212-5.213 5.212zM12.037 21.982c-1.696 0-3.334-.422-4.799-1.215l-3.446 2.149-.015.148-.049.196-.064.297-.016.199-.148.322-.346.423l-3.492-2.164c-.718.198-1.48.322-2.282.322-4.724 0-8.563-3.839-8.563-8.563 0-1.549.423-2.993 1.165-4.23l2.614 1.628c.173.099.372.173.572.074.742-.099.298-.396.864-.548 1.136-.148.273-.372.422-.644.547-.273.149-.548.322-.823.447l-2.713 1.7c-1.312 1.086-3.023 1.7-4.847 1.7-4.724 0-8.553-3.839-8.553-8.553 0-4.724 3.839-8.563 8.563-8.563z"
        fill="currentColor"
      />
    </svg>
  );
}

// const contactInfo = [
//   { icon: Mail, title: 'Email', value: 'contact@gemcertify.com' },
//   { icon: Phone, title: 'Phone', value: '+1 (555) 123-4567' },
//   { icon: MapPin, title: 'Address', value: 'No 35, 3120 Lane, Beadonpura, Karol Bagh, New Delhi, Delhi 110005' },
//   { icon: Clock, title: 'Business Hours', value: 'Mon - Fri: 9:00 AM - 6:00 PM' },
// ];
const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    value: "3120 Lane No 35, Beadonpura, Karol Bagh, New Delhi, Delhi 110005",
  },
  {
    icon: Mail,
    title: "Email",
    value: "Igcgemcenter@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91-1143571032 , +91-8010019074",
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon - Sat: 10:00 AM - 7:00 PM",
  },
];

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message Sent!",
        description:
          "Thank you for contacting us. We will get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground">
              Get in touch with our expert team for all your gem certification
              needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1 space-y-6"
            >
              {contactInfo.map((info, index) => (
                <Card key={index} className="glass-card p-6">
                  <CardContent className="p-0 flex items-start">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1">
                        {info.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {info.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card className="glass-card p-6 mt-8">
                <CardContent className="p-0">
                  <h3 className="font-bold text-primary mb-4">
                    Quick Inquiries
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    For urgent matters or quick questions, reach out to us
                    through any of these channels.
                  </p>
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full border-primary/30 hover:bg-primary/5 hover:border-primary/50 transition-all duration-300"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                    <a
                      href="https://wa.me/918938034727"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-[#25D366] hover:bg-[#20BA5C] text-white font-medium py-6 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden"
                      >
                        {/* WhatsApp Gradient Overlay */}
                        <motion.div
                          initial={false}
                          whileHover={{ opacity: 0.1 }}
                          className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                        />
                        <WhatsAppIcon className="w-5 h-5 relative z-10" />
                        <span className="relative z-10 flex items-center">
                          Go to WhatsApp
                          <MessageCircle className="ml-2 w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                        </span>
                      </motion.button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <Card className="glass-card p-8">
                <CardContent className="p-0">
                  <h2 className="text-3xl font-bold text-gradient mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Name *
                        </label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your name"
                          className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email *
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Subject *
                      </label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="How can we help?"
                        className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us more about your inquiry..."
                        className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {loading ? (
                        <span className="flex items-center">
                          <span className="loader mr-2 w-5 h-5" />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          Send Message <Send className="ml-2 w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-gradient mb-4">
              Visit Our Laboratory
            </h2>
            <p className="text-xl text-muted-foreground">
              Find us at No 35, 3120 Lane, Beadonpura, Karol Bagh, New Delhi
            </p>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl border-4 border-background"
          >
            <div
              className="relative w-full"
              style={{ paddingBottom: "56.25%" }}
            >
              <iframe
                src="https://www.google.com/maps?q=No+35,+3120+Lane,+Beadonpura,+Karol+Bagh,+New+Delhi,+Delhi+110005&output=embed"
                width="100%"
                height="100%"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  border: 0,
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="bg-muted"
              />
            </div>
          </motion.div>

          {/* Additional Location Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 glass-card p-8 rounded-3xl"
          >
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-primary mb-2">Location</h3>
                <p className="text-sm text-muted-foreground">
                  No 35, 3120 Lane
                  <br />
                  Beadonpura, Karol Bagh
                  <br />
                  New Delhi, Delhi 110005
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-primary mb-2">Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Monday - Saturday
                  <br />
                  10:00 AM - 7:00 PM
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-primary mb-2">Contact</h3>
                <p className="text-sm text-muted-foreground">
                  +91-1143571032 <br /> +91-8010019074
                  <br />
                  igcgemcenter@gmail.com
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
