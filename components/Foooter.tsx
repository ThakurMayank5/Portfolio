"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Heart,
  ArrowUp,
  Code2,
} from "lucide-react";
import { Outfit, Space_Grotesk } from "next/font/google";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/ThakurMayank5", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/thakurmayank5",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:mayank.singh5t@gmail.com", label: "Email" },
    { icon: FileText, href: "/resume.pdf", label: "Resume" },
  ];

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-background border-t border-foreground/10 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />

      <motion.div
        className="absolute top-0 left-1/4 w-64 h-64 bg-foreground/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Link href="/" className="inline-block">
              <motion.h3
                whileHover={{ scale: 1.05 }}
                className={`${outfit.className} text-2xl font-bold bg-gradient-to-r from-foreground via-foreground/70 to-foreground bg-[length:200%_auto] bg-clip-text text-transparent`}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                Mayank Singh
              </motion.h3>
            </Link>
            <p className={`${spaceGrotesk.className} text-sm text-muted-foreground leading-relaxed`}>
              Software Engineer (Full-Stack, Cloud & Cross-Platform Apps)
              passionate about building scalable systems and intuitive user
              experiences.
            </p>
            <div className={`${spaceGrotesk.className} flex items-center gap-2 text-sm text-muted-foreground`}>
              <Code2 className="w-4 h-4" />
              <span>
                Building intelligent, reliable, and cross-platform software.
              </span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className={`${spaceGrotesk.className} text-lg font-semibold`}>Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <motion.li key={link.href} whileHover={{ x: 5 }}>
                  <Link
                    href={link.href}
                    className={`${spaceGrotesk.className} text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 inline-block`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className={`${spaceGrotesk.className} text-lg font-semibold`}>Get In Touch</h4>
            <div className={`${spaceGrotesk.className} space-y-2 text-sm text-muted-foreground`}>
              <p>Let&apos;s collaborate or discuss tech ideas!</p>
              <motion.a
                href="mailto:mayank.singh5t@gmail.com"
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 text-foreground hover:text-foreground/80 transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                mayank.singh5t@gmail.com
              </motion.a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className={`${spaceGrotesk.className} text-lg font-semibold`}>Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className={`${spaceGrotesk.className} text-sm text-muted-foreground flex items-center gap-2`}
          >
            <span>© {new Date().getFullYear()} Mayank Singh. Crafted with</span>
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            </motion.span>
            <span>passion and caffeine ☕</span>
          </motion.p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="p-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Decorative dots */}
      <motion.div
        className="absolute bottom-10 left-10 w-2 h-2 bg-foreground rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-10 right-20 w-2 h-2 bg-foreground rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          delay: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </footer>
  );
}

export default Footer;