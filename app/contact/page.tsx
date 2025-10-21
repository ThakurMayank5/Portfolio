"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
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

function ContactPage() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus("idle");

    try {
      const response = await fetch("https://formspree.io/f/myznaeyk", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: new FormData(e.currentTarget),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "mayank.singh5t@gmail.com",
      href: "mailto:mayank.singh5t@gmail.com",
      description: "Drop me an email anytime",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 9555515358",
      href: "tel:+919555515358",
      description: "9 AM - 6 PM IST",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Noida, India",
      href: "#",
      description: "Open to remote opportunities",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: "https://github.com/ThakurMayank5",
      username: "ThakurMayank5",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: "https://linkedin.com/in/thakurmayank5",
      username: "Mayank Singh",
    },
    {
      icon: Twitter,
      name: "Twitter",
      href: "https://twitter.com/ThakurMayank__",
      username: "@ThakurMayank__",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4">
      {/* Background decorative elements */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <motion.div
        className="fixed top-20 right-10 w-96 h-96 bg-foreground/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="fixed bottom-20 left-10 w-72 h-72 bg-foreground/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <span
              className={`${spaceGrotesk.className} px-4 py-2 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-full text-sm font-medium text-muted-foreground flex items-center gap-2`}
            >
              <MessageSquare className="w-4 h-4" />
              Let&apos;s Connect
            </span>
          </motion.div>

          <h1
            className={`${outfit.className} text-4xl md:text-5xl lg:text-6xl font-bold mb-4`}
          >
            <motion.span
              className="inline-block bg-gradient-to-r from-foreground via-foreground/70 to-foreground bg-[length:200%_auto] bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              Get In Touch
            </motion.span>
          </h1>

          <p
            className={`${spaceGrotesk.className} text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto`}
          >
            Have a project in mind or just want to say hi? I&apos;d love to hear
            from you. Drop me a message and I&apos;ll get back to you as soon as
            possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-1 space-y-6"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.title}
                  href={info.href}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, x: 5 }}
                  className="block p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 bg-foreground/10 rounded-xl flex items-center justify-center flex-shrink-0"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <div>
                      <h3
                        className={`${spaceGrotesk.className} font-bold mb-1`}
                      >
                        {info.title}
                      </h3>
                      <p
                        className={`${spaceGrotesk.className} text-sm text-foreground/80 mb-1`}
                      >
                        {info.value}
                      </p>
                      <p
                        className={`${spaceGrotesk.className} text-xs text-muted-foreground`}
                      >
                        {info.description}
                      </p>
                    </div>
                  </div>
                </motion.a>
              );
            })}

            {/* Availability */}
            <motion.div
              variants={itemVariants}
              className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-foreground/10 rounded-xl flex items-center justify-center flex-shrink-0"
                >
                  <Clock className="w-6 h-6" />
                </motion.div>
                <div>
                  <h3 className={`${spaceGrotesk.className} font-bold mb-2`}>
                    Availability
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      className="w-2 h-2 bg-green-500 rounded-full"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [1, 0.6, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <span
                      className={`${spaceGrotesk.className} text-sm text-green-600 dark:text-green-400 font-medium`}
                    >
                      Available for projects
                    </span>
                  </div>
                  <p
                    className={`${spaceGrotesk.className} text-xs text-muted-foreground`}
                  >
                    Response time: Within 24 hours
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl"
            >
              <h3 className={`${spaceGrotesk.className} font-bold mb-4`}>
                Connect on Social
              </h3>
              <div className="space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className={`${spaceGrotesk.className} flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300`}
                    >
                      <Icon className="w-5 h-5" />
                      <div>
                        <div className="font-medium text-foreground">
                          {social.name}
                        </div>
                        <div className="text-xs">{social.username}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 transition-all duration-300"
            >
              <h2
                className={`${outfit.className} text-2xl md:text-3xl font-bold mb-6`}
              >
                Send Me a Message
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className={`${spaceGrotesk.className} block text-sm font-medium mb-2`}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`${spaceGrotesk.className} w-full px-4 py-3 bg-background/50 border border-foreground/10 rounded-xl focus:outline-none focus:border-foreground/20 transition-colors duration-300`}
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className={`${spaceGrotesk.className} block text-sm font-medium mb-2`}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`${spaceGrotesk.className} w-full px-4 py-3 bg-background/50 border border-foreground/10 rounded-xl focus:outline-none focus:border-foreground/20 transition-colors duration-300`}
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className={`${spaceGrotesk.className} block text-sm font-medium mb-2`}
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`${spaceGrotesk.className} w-full px-4 py-3 bg-background/50 border border-foreground/10 rounded-xl focus:outline-none focus:border-foreground/20 transition-colors duration-300`}
                      placeholder="Project Inquiry"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className={`${spaceGrotesk.className} block text-sm font-medium mb-2`}
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`${spaceGrotesk.className} w-full px-4 py-3 bg-background/50 border border-foreground/10 rounded-xl focus:outline-none focus:border-foreground/20 transition-colors duration-300 resize-none`}
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`${spaceGrotesk.className} w-full px-8 py-4 bg-foreground text-background rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>

              {/* Success/Error Messages */}
              {formStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <div>
                    <p
                      className={`${spaceGrotesk.className} font-medium text-green-600 dark:text-green-400`}
                    >
                      Message sent successfully!
                    </p>
                    <p
                      className={`${spaceGrotesk.className} text-sm text-green-600/80 dark:text-green-400/80`}
                    >
                      I&apos;ll get back to you as soon as possible.
                    </p>
                  </div>
                </motion.div>
              )}

              {formStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                  <div>
                    <p
                      className={`${spaceGrotesk.className} font-medium text-red-600 dark:text-red-400`}
                    >
                      Something went wrong
                    </p>
                    <p
                      className={`${spaceGrotesk.className} text-sm text-red-600/80 dark:text-red-400/80`}
                    >
                      Please try again later or email me directly.
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* FAQ or Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div
            className={`${spaceGrotesk.className} inline-flex items-center gap-3 px-6 py-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-full`}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.6, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <MessageSquare className="w-5 h-5" />
            </motion.div>
            <span className="text-sm font-medium text-muted-foreground">
              Typical response time: Within 24 hours
            </span>
          </div>
        </motion.div>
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
        className="absolute top-1/3 right-20 w-2 h-2 bg-foreground rounded-full"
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
    </div>
  );
}

export default ContactPage;
