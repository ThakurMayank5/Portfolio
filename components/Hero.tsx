"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, FileText } from "lucide-react";
import { LightRays } from "./ui/light-rays";
import { Outfit, Space_Grotesk } from "next/font/google";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

function Hero() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/ThakurMayank5", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/mayank-singh5",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:mayank.singh5t@gmail.com", label: "Email" },
    { icon: FileText, href: "/resume.pdf", label: "Resume" },
  ];

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background px-4 pt-24">
      <LightRays />
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_100%)]" />

      {/* Floating elements */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-foreground/5 rounded-full blur-3xl"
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
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-foreground/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl w-full mx-auto text-center space-y-6 sm:space-y-8">
        {/* Name with gradient animation */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`${outfit.className} text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight`}
        >
          <motion.span
            className="inline-block bg-gradient-to-r from-foreground via-foreground/70 to-foreground bg-[length:200%_auto] bg-clip-text text-transparent py-2"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            Hi, I am Mayank Singh
          </motion.span>
        </motion.h1>

        {/* Role/Title with typing effect visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-2"
        >
          <h2 className={`${spaceGrotesk.className} text-xl md:text-3xl font-semibold text-foreground/90`}>
            Software Engineer (Full-Stack, Cloud & Cross-Platform Apps)
          </h2>
          <p className={`${spaceGrotesk.className} text-base md:text-lg text-muted-foreground max-w-xl mx-auto`}>
            Building scalable, user-focused apps with modern web, cloud, and system-level technologies.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToProjects}
            className={`${spaceGrotesk.className} px-8 py-4 bg-foreground text-background rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 w-full sm:w-auto`}
          >
            View My Work
          </motion.button>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${spaceGrotesk.className} px-8 py-4 bg-transparent border-2 border-foreground/20 text-foreground rounded-xl font-semibold hover:bg-foreground/5 transition-colors duration-300 w-full sm:w-auto`}
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex gap-4 justify-center items-center pt-8"
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl hover:bg-foreground/10 transition-colors duration-300"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>

        {/* Buy Me a Coffee Link */}
        <motion.a
          href="https://www.buymeacoffee.com/ThakurMayank5"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`${spaceGrotesk.className} inline-flex items-center gap-2 px-6 py-3 mt-6 mb-2 bg-yellow-400 text-black rounded-xl font-semibold shadow hover:bg-yellow-300 transition-colors duration-300`}
          aria-label="Buy Me a Coffee"
        >
          <span role="img" aria-label="coffee">
            ☕
          </span>{" "}
          Buy Me a Coffee
        </motion.a>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="pt-8"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className={`${spaceGrotesk.className} flex flex-col items-center gap-2 text-muted-foreground cursor-pointer`}
            onClick={scrollToProjects}
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <motion.div
              whileHover={{ scale: 1.2 }}
              className="p-2 bg-foreground/5 rounded-full border border-foreground/10"
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-2 h-2 bg-foreground rounded-full"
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
        className="absolute top-1/3 right-20 w-2 h-2 bg-foreground rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          delay: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-foreground rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </section>
  );
}

export default Hero;