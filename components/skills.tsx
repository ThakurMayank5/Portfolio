"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Smartphone,
  Server,
  Database,
  Globe,
  Cloud,
  Cpu,
  Package,
} from "lucide-react";
import {
  JavaScriptIcon,
  TypeScriptIcon,
  PythonIcon,
  GoIcon,
  RustIcon,
  JavaIcon,
  CIcon,
  CppIcon,
  ReactIcon,
  NextJSIcon,
  HTMLIcon,
  CSSIcon,
  TailwindIcon,
  FramerIcon,
  ReduxIcon,
  ReactNativeIcon,
  NodeJSIcon,
  ExpressIcon,
  FlaskIcon,
  GinIcon,
  GorillaIcon,
  MongoDBIcon,
  PostgreSQLIcon,
  RedisIcon,
  SQLiteIcon,
  FirebaseIcon,
  ExpoIcon,
  TauriIcon,
  ElectronIcon,
  DockerIcon,
  KubernetesIcon,
  VercelIcon,
  GitIcon,
  GitHubActionsIcon,
  NginxIcon,
  SQLIcon,
} from "./icons";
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

function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Languages",
      icon: Code2,
      skills: [
        { name: "JavaScript", icon: JavaScriptIcon },
        { name: "TypeScript", icon: TypeScriptIcon },
        { name: "Python", icon: PythonIcon },
        { name: "Golang", icon: GoIcon },
        { name: "Rust", icon: RustIcon },
        { name: "Java", icon: JavaIcon },
        { name: "C", icon: CIcon },
        { name: "C++", icon: CppIcon },
        { name: "SQL", icon: SQLIcon },
      ],
    },
    {
      title: "Frontend",
      icon: Globe,
      skills: [
        { name: "React", icon: ReactIcon },
        { name: "Next.js", icon: NextJSIcon },
        { name: "HTML", icon: HTMLIcon },
        { name: "CSS", icon: CSSIcon },
        { name: "Tailwind CSS", icon: TailwindIcon },
        { name: "Framer Motion", icon: FramerIcon },
        { name: "Redux", icon: ReduxIcon },
        { name: "React Native", icon: ReactNativeIcon },
      ],
    },
    {
      title: "Backend & APIs",
      icon: Server,
      skills: [
        { name: "Node.js", icon: NodeJSIcon },
        { name: "Express", icon: ExpressIcon },
        { name: "Flask", icon: FlaskIcon },
        { name: "Gin", icon: GinIcon },
        { name: "Gorilla Mux", icon: GorillaIcon },
      ],
    },
    {
      title: "Databases",
      icon: Database,
      skills: [
        { name: "MongoDB", icon: MongoDBIcon },
        { name: "PostgreSQL", icon: PostgreSQLIcon },
        { name: "Redis", icon: RedisIcon },
        { name: "SQLite", icon: SQLiteIcon },
        { name: "Firebase", icon: FirebaseIcon },
      ],
    },
    {
      title: "Mobile & Desktop",
      icon: Smartphone,
      skills: [
        { name: "React Native", icon: ReactNativeIcon },
        { name: "Expo", icon: ExpoIcon },
        { name: "Tauri", icon: TauriIcon },
        { name: "Electron", icon: ElectronIcon },
      ],
    },
    {
      title: "DevOps & Cloud",
      icon: Cloud,
      skills: [
        { name: "Docker", icon: DockerIcon },
        { name: "Kubernetes", icon: KubernetesIcon },
        { name: "Vercel", icon: VercelIcon },
        { name: "Git", icon: GitIcon },
        { name: "GitHub Actions", icon: GitHubActionsIcon },
        { name: "Nginx", icon: NginxIcon },
      ],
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-20 px-4 overflow-hidden bg-background"
    >
      <LightRays />
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />

      <motion.div
        className="absolute top-20 right-10 w-64 h-64 bg-foreground/5 rounded-full blur-3xl"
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
        className="absolute bottom-20 left-10 w-72 h-72 bg-foreground/5 rounded-full blur-3xl"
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

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <span className={`${spaceGrotesk.className} px-4 py-2 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-full text-sm font-medium text-muted-foreground flex items-center gap-2`}>
              <Cpu className="w-4 h-4" />
              My Expertise
            </span>
          </motion.div>

          <h2 className={`${outfit.className} text-4xl md:text-5xl lg:text-6xl font-bold mb-4`}>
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
              Skills & Technologies
            </motion.span>
          </h2>

          <p className={`${spaceGrotesk.className} text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto`}>
            A comprehensive toolkit for building modern, scalable applications
            across the full stack
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <motion.div
                key={category.title}
                variants={categoryVariants}
                className="relative group"
              >
                {/* Card */}
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="h-full p-6 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl hover:border-foreground/20 hover:shadow-xl transition-all duration-300"
                >
                  {/* Category Title */}
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="w-12 h-12 bg-foreground/10 rounded-xl flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <CategoryIcon className="w-6 h-6" />
                    </motion.div>
                    <h3 className={`${spaceGrotesk.className} text-xl font-bold`}>{category.title}</h3>
                  </div>

                  {/* Skills */}
                  <motion.div
                    className="grid grid-cols-2 gap-3"
                    variants={{
                      visible: {
                        transition: {
                          staggerChildren: 0.05,
                        },
                      },
                    }}
                  >
                    {category.skills.map((skill) => {
                      return (
                        <motion.div
                          key={skill.name}
                          variants={skillVariants}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative group/skill cursor-pointer h-full"
                        >
                          <div className="h-full p-3 bg-background/50 border border-foreground/10 rounded-xl hover:border-foreground/20 transition-all duration-300 hover:shadow-lg flex flex-col">
                            <div className="flex-1 flex items-center justify-center">
                              <motion.div
                                className="text-3xl"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                transition={{ duration: 0.3 }}
                              >
                                <skill.icon />
                              </motion.div>
                            </div>
                            <span className={`${spaceGrotesk.className} text-xs font-medium text-foreground/90 leading-tight text-center pb-1`}>
                              {skill.name}
                            </span>

                            {/* Hover effect */}
                            <motion.div
                              className="absolute inset-0 bg-foreground/5 rounded-xl opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300"
                              initial={false}
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </motion.div>

                {/* Decorative corner accent */}
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 bg-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Package className="w-5 h-5" />
            </motion.div>
            <span className={`${spaceGrotesk.className} text-sm font-medium text-muted-foreground`}>
              Always learning and expanding my skillset
            </span>
          </div>
        </motion.div>
      </div>

      {/* Additional floating decorative dots */}
      <motion.div
        className="absolute bottom-20 left-20 w-2 h-2 bg-foreground rounded-full"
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
        className="absolute top-1/2 right-20 w-2 h-2 bg-foreground rounded-full"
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
      <motion.div
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-foreground rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          delay: 0.75,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </section>
  );
}

export default Skills;