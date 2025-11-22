"use client";

import { motion } from "framer-motion";
import { Brain, Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "Tentang Kami", href: "#about" },
      { name: "Layanan", href: "#services" },
      { name: "Harga", href: "#pricing" },
      { name: "Blog", href: "#blog" },
    ],
    services: [
      { name: "AI Development", href: "#ai-dev" },
      { name: "MVP Creation", href: "#mvp" },
      { name: "Consulting", href: "#consulting" },
      { name: "Support", href: "#support" },
    ],
    legal: [
      { name: "Kebijakan Privasi", href: "#privacy" },
      { name: "Syarat & Ketentuan", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
    ],
  };

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-8 h-8 bg-gradient-to-br from-linear-blue to-linear-purple rounded-lg flex items-center justify-center"
                >
                  <Brain className="w-5 h-5 text-white" />
                </motion.div>
                <span className="text-xl font-bold font-parkinsans bg-gradient-to-r from-linear-blue to-linear-purple bg-clip-text text-transparent">
                  AI MVP Agency
                </span>
              </div>
              <p className="text-muted-foreground max-w-md">
                Kami adalah agency spesialis pembuatan MVP dengan teknologi AI yang
                membantu startup dan enterprise mengembangkan produk digital inovatif.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-gradient-to-br hover:from-linear-blue hover:to-linear-purple hover:text-white transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 className="font-semibold mb-4 capitalize text-foreground">
                {category === 'company' ? 'Perusahaan' : category === 'services' ? 'Layanan' : 'Legal'}
              </h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (categoryIndex * 0.1) + (linkIndex * 0.05) }}
                      whileHover={{ x: 5 }}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border/40"
        >
          <div className="max-w-md mx-auto text-center">
            <h3 className="font-semibold mb-2">Newsletter</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Dapatkan update terbaru tentang AI dan MVP development
            </p>
            <div className="flex space-x-2">
              <Input
                type="email"
                placeholder="Email Anda"
                className="bg-muted border-border/40"
              />
              <Button className="bg-gradient-to-r from-linear-blue to-linear-purple hover:from-linear-blue/90 hover:to-linear-purple/90 text-white border-0">
                Subscribe
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground"
        >
          <p>&copy; {currentYear} AI MVP Agency. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <div className="flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>hello@aimvpagency.com</span>
            </div>
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span>+62 812-3456-7890</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}