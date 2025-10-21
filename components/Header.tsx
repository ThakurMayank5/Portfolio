"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ModeToggle } from "./ModeToggle";
import { Outfit, Space_Grotesk } from "next/font/google";

// Configure fonts
const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          top: isScrolled ? "0.5rem" : "1rem",
          width: isScrolled ? "90%" : "95%",
        }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        className="fixed left-1/2 -translate-x-1/2 max-w-6xl z-50"
      >
        <motion.div
          animate={{
            backgroundColor: isScrolled
              ? "hsl(var(--background) / 0.95)"
              : "hsl(var(--background) / 0.8)",
            borderColor: isScrolled
              ? "hsl(var(--border) / 0.8)"
              : "hsl(var(--border) / 0.6)",
          }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl py-4 px-6 backdrop-blur-xl border shadow-2xl"
        >
          <div className="flex items-center justify-between">
            {/* Logo/Name */}
            <Link href="/" className="relative group">
              <motion.h1
                whileHover={{ scale: 1.05 }}
                className={`${outfit.className} text-2xl md:text-3xl font-bold bg-gradient-to-r from-foreground via-foreground/70 to-foreground bg-[length:200%_auto] bg-clip-text text-transparent pb-1`}
                style={{
                  backgroundPosition: "0% 50%",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%"],
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 10,
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                Mayank Singh
              </motion.h1>
              <motion.div
                className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-foreground to-foreground/50"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <ul className="flex items-center space-x-2">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <motion.li
                      key={item.href}
                      className="relative"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        href={item.href}
                        className={`${spaceGrotesk.className} relative px-5 py-2.5 rounded-xl font-medium transition-colors duration-300 block ${
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {/* Active background */}
                        <AnimatePresence>
                          {isActive && (
                            <motion.span
                              layoutId="activeTab"
                              className="absolute inset-0 bg-foreground/10 rounded-xl"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 30,
                              }}
                            />
                          )}
                        </AnimatePresence>

                        {/* Text */}
                        <span className="relative z-10">{item.label}</span>

                        {/* Hover underline */}
                        {!isActive && (
                          <motion.span
                            className="absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-foreground"
                            initial={{ width: 0 }}
                            whileHover={{ width: "75%" }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <ModeToggle />

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/95 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <nav className="relative h-full flex items-center justify-center">
              <motion.ul
                className="space-y-2 px-8 w-full max-w-md"
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
                  },
                  closed: {
                    transition: { staggerChildren: 0.05, staggerDirection: -1 },
                  },
                }}
              >
                {navItems.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <motion.li
                      key={item.href}
                      variants={{
                        open: {
                          y: 0,
                          opacity: 1,
                          transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 24,
                          },
                        },
                        closed: {
                          y: 20,
                          opacity: 0,
                          transition: {
                            duration: 0.2,
                          },
                        },
                      }}
                      whileHover={{ scale: 1.03, x: 10 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`${spaceGrotesk.className} block px-6 py-4 rounded-2xl font-medium text-lg transition-all duration-300 relative overflow-hidden ${
                          isActive
                            ? "text-foreground shadow-lg"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeMobile"
                            className="absolute inset-0 bg-foreground/10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;