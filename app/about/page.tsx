"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  Heart,
  Music,
  Gamepad2,
  Sparkles,
  Target,
  Users,
  Lightbulb,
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

function AboutPage() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  const experienceRef = useRef(null);
  const experienceInView = useInView(experienceRef, {
    once: true,
    margin: "-100px",
  });

  const experiences: {
    title: string;
    company: string;
    period: string;
    description: string;
    icon: React.ElementType;
    skills: string[];
  }[] = [
    // {
    //   title: "Software Engineer (Full Stack, Cloud & Cross-Platform Apps)",
    //   company: "Independent / Open Source Projects",
    //   period: "2023 - Present",
    //   description:
    //     "Developing full-stack web and desktop apps using Next.js, Tauri, and Rust. Exploring distributed systems, AI integrations, and developer tools.",
    //   icon: Code2,
    //   skills: ["Next.js", "Tauri", "Rust", "TypeScript", "PostgreSQL"],
    // },
    // {
    //   title: "AI Research & Development Intern",
    //   company: "University Project – Path Planning for UAVs",
    //   period: "2022 - 2023",
    //   description:
    //     "Developed and optimized UAV path planning algorithms using Dijkstra's, A*, and Deep Reinforcement Learning (PPO/DQN) with evolutionary optimization.",
    //   icon: Target,
    //   skills: ["Python", "RL", "Stable-Baselines3", "DEAP", "OpenAI Gym"],
    // },
    // {
    //   title: "Freelance Web Developer",
    //   company: "Various Clients",
    //   period: "2021 - 2022",
    //   description:
    //     "Built responsive websites and lightweight SaaS dashboards using React and Tailwind CSS, with integrations for authentication and analytics.",
    //   icon: Briefcase,
    //   skills: ["React", "Firebase", "Tailwind", "Vercel"],
    // },
  ];

  const education = [
    {
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "Amity University, Noida",
      period: "2024 - 2028",
      description:
        "Graduating with a focus on software development, algorithms, ML/AI, and cloud computing.",
      icon: GraduationCap,
    },
  ];

  const certifications: {
    name: string;
    issuer: string;
    year: string;
    icon: React.ElementType;
  }[] = [
    // {
    //   name: "AWS Certified Developer",
    //   issuer: "Amazon Web Services",
    //   year: "2023",
    //   icon: Award,
    // },
    // {
    //   name: "Google Cloud Professional",
    //   issuer: "Google Cloud",
    //   year: "2022",
    //   icon: Award,
    // },
    // {
    //   name: "React Advanced Certification",
    //   issuer: "Meta",
    //   year: "2021",
    //   icon: Award,
    // },
  ];

  const interests = [
    { name: "Open Source", icon: Heart },
    { name: "AI & Robotics", icon: Target },
    { name: "Gaming", icon: Gamepad2 },
    { name: "Music", icon: Music },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Experimenting with AI, cloud, and cross-platform systems to push limits.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Thriving in open-source and community-driven development.",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Writing efficient, maintainable, and scalable code.",
    },
    {
      icon: Sparkles,
      title: "Growth",
      description:
        "Learning continuously and building tools that make life easier.",
    },
  ];

  const stats = [
    { label: "Years of Experience", value: "2+" },
    { label: "Projects Completed", value: "20+" },
    { label: "Open Source Contributions", value: "15+" },
    { label: "Cups of Coffee", value: "∞" },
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

      <div className="relative z-10 max-w-5xl mx-auto">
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
              <Heart className="w-4 h-4" />
              Get to know me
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
              About Me
            </motion.span>
          </h1>

          <p
            className={`${spaceGrotesk.className} text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto`}
          >
            Software Engineer building intelligent, cross-platform applications
            with cloud and AI.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          variants={containerVariants}
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl text-center hover:border-foreground/20 transition-all duration-300"
            >
              <motion.div
                className={`${outfit.className} text-3xl md:text-4xl font-bold mb-2`}
                initial={{ scale: 0 }}
                animate={statsInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: index * 0.1, type: "spring" }}
              >
                {stat.value}
              </motion.div>
              <div
                className={`${spaceGrotesk.className} text-sm text-muted-foreground`}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 bg-foreground/10 rounded-xl flex items-center justify-center"
              >
                <Sparkles className="w-6 h-6" />
              </motion.div>
              <h2
                className={`${outfit.className} text-2xl md:text-3xl font-bold`}
              >
                My Story
              </h2>
            </div>
            <div
              className={`${spaceGrotesk.className} space-y-4 text-muted-foreground leading-relaxed`}
            >
              <p>
                Hi! I&apos;m Mayank Singh — a passionate full-stack developer
                who loves building modern, high-performance web and
                cross-platform applications. My journey in tech began with
                curiosity about how software works, which quickly grew into a
                drive to create impactful and elegant digital experiences.
              </p>
              <p>
                I specialize in crafting everything from sleek web interfaces to
                desktop applications. I enjoy combining strong technical
                foundations with creativity to solve real-world problems.
              </p>
              <p>
                Beyond personal projects, I actively share my work through
                open-source repositories and continuously explore new
                technologies in cloud computing, DevOps, and AI-driven systems.
                I&apos;m always excited to collaborate on innovative ideas and
                contribute to meaningful projects.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2
            className={`${outfit.className} text-2xl md:text-3xl font-bold mb-8 text-center`}
          >
            Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 transition-all duration-300"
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
                        className={`${spaceGrotesk.className} text-lg font-bold mb-2`}
                      >
                        {value.title}
                      </h3>
                      <p
                        className={`${spaceGrotesk.className} text-sm text-muted-foreground`}
                      >
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Experience Section */}
        {experiences.length > 0 && (
          <motion.div
            ref={experienceRef}
            initial={{ opacity: 0, y: 20 }}
            animate={
              experienceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-16"
          >
            <h2
              className={`${outfit.className} text-2xl md:text-3xl font-bold mb-8`}
            >
              Work Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp, index) => {
                const Icon = exp.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      experienceInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -20 }
                    }
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 bg-foreground/10 rounded-xl flex items-center justify-center flex-shrink-0"
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3
                            className={`${spaceGrotesk.className} text-xl font-bold`}
                          >
                            {exp.title}
                          </h3>
                          <span
                            className={`${spaceGrotesk.className} text-sm text-muted-foreground`}
                          >
                            {exp.period}
                          </span>
                        </div>
                        <p
                          className={`${spaceGrotesk.className} text-foreground/80 font-medium mb-2`}
                        >
                          {exp.company}
                        </p>
                        <p
                          className={`${spaceGrotesk.className} text-sm text-muted-foreground leading-relaxed mb-3`}
                        >
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className={`${spaceGrotesk.className} px-3 py-1 text-xs font-medium bg-foreground/10 text-foreground/90 rounded-full`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <h2
            className={`${outfit.className} text-2xl md:text-3xl font-bold mb-8`}
          >
            Education
          </h2>
          <div className="space-y-6">
            {education.map((edu, index) => {
              const Icon = edu.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 bg-foreground/10 rounded-xl flex items-center justify-center flex-shrink-0"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3
                          className={`${spaceGrotesk.className} text-xl font-bold`}
                        >
                          {edu.degree}
                        </h3>
                        <span
                          className={`${spaceGrotesk.className} text-sm text-muted-foreground`}
                        >
                          {edu.period}
                        </span>
                      </div>
                      <p
                        className={`${spaceGrotesk.className} text-foreground/80 font-medium mb-2`}
                      >
                        {edu.institution}
                      </p>
                      <p
                        className={`${spaceGrotesk.className} text-sm text-muted-foreground leading-relaxed`}
                      >
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Certifications */}
        {certifications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mb-16"
          >
            <h2
              className={`${outfit.className} text-2xl md:text-3xl font-bold mb-8`}
            >
              Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl text-center hover:border-foreground/20 transition-all duration-300"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8 mx-auto mb-3" />
                    </motion.div>
                    <h3 className={`${spaceGrotesk.className} font-bold mb-2`}>
                      {cert.name}
                    </h3>
                    <p
                      className={`${spaceGrotesk.className} text-sm text-muted-foreground mb-1`}
                    >
                      {cert.issuer}
                    </p>
                    <p
                      className={`${spaceGrotesk.className} text-xs text-muted-foreground`}
                    >
                      {cert.year}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2
            className={`${outfit.className} text-2xl md:text-3xl font-bold mb-8`}
          >
            When I&apos;m Not Coding
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl text-center hover:border-foreground/20 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-8 h-8 mx-auto mb-3" />
                  </motion.div>
                  <p
                    className={`${spaceGrotesk.className} text-sm font-medium`}
                  >
                    {interest.name}
                  </p>
                </motion.div>
              );
            })}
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

export default AboutPage;
