"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useMemo } from "react";
import { getRepoStats } from "../lib/githubStats";
import Link from "next/link";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Folder,
  Star,
  GitFork,
} from "lucide-react";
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

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo: string | null;
  stars: number | null;
  forks: number | null;
};

function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const initialProjects: Project[] = useMemo(
    () => [
      {
        title: "AuthMate Desktop",
        description:
          "Cross-platform desktop application for 2 step authentication on Codeforces using Tauri and Rust.",
        image: "/projects/authmate-logo.png",
        tags: [
          "Tauri",
          "Rust",
          "TypeScript",
          "React",
          "TailwindCSS",
          "SQLite",
          "Firebase",
          "Upstash",
          "Redis",
          "Real-time",
          "Vercel",
          "Crypto",
          "Security",
        ],
        github: "https://github.com/Authmate2fa/AuthMate-Desktop",
        demo: "https://auth-mate-web.vercel.app/",
        stars: null,
        forks: null,
      },
      {
        title: "AuthMate Web",
        description:
          "A secure and user-friendly web application for downloading AuthMate 2FA desktop app, detailed setup guides, documentation, and support.",
        image: "/projects/authmate-logo.png",
        tags: [
          "Next.js",
          "TypeScript",
          "React",
          "TailwindCSS",
          "Node.js",
          "Firebase",
          "Upstash",
          "Redis",
          "Vercel",
          "Real-time",
        ],
        github: "https://github.com/Authmate2fa/AuthMate-Web",
        demo: "https://auth-mate-web.vercel.app/",
        stars: null,
        forks: null,
      },
      {
        title: "Vector Embeddings in Rust",
        description:
          "A Rust implementation of vector embeddings for efficient similarity search and clustering.",
        image: "/projects/rust-embeddings.svg",
        tags: ["Rust", "Machine Learning", "Embeddings"],
        github: "https://github.com/ThakurMayank5/Vector-Embeddings-in-Rust",
        demo: null,
        stars: null,
        forks: null,
      },
      {
        title: "Oblivion",
        description:
          "Never forget, always find. Oblivion is a cutting-edge note-taking desktop application that transforms how you organize and retrieve your thoughts using the power of AI. It also contains installers for various platforms.",
        image:
          "https://raw.githubusercontent.com/ThakurMayank5/Oblivion/main/.github/ss-3.png",
        tags: [
          "Rust",
          "Machine Learning",
          "Embeddings",
          "AI",
          "Tauri",
          "TypeScript",
          "React",
          "SQLite",
          "TailwindCSS",
        ],
        github: "https://github.com/ThakurMayank5/Oblivion",
        demo: "https://example.com",
        stars: null,
        forks: null,
      },
      {
        title: "Phantom TV",
        description:
          "Anime streaming platform with a vast library, and a seamless viewing experience. Has both japanese and dubbed anime. And an extensive search and filter system to find your favourite anime quickly.",
        image: "/projects/portfolio.jpg",
        tags: ["React", "TypeScript", "Next.js", "Vercel"],
        github: "https://github.com/ThakurMayank5/Phantom-TV",
        demo: "https://example.com",
        stars: null,
        forks: null,
      },
      {
        title: "Chat Hive",
        description:
          "A real time chat application with no server infrastructure made using just firebase.",
        image: "/projects/chat-hive.png",
        tags: [
          "Typescript",
          "Next.js",
          "React",
          "Node.js",
          "Firebase",
          "Vercel",
        ],
        github: "https://github.com/ThakurMayank7/Chat-Hive",
        demo: "https://chat-hive-eight.vercel.app/",
        stars: null,
        forks: null,
      },
    ],
    []
  );

  const [projects, setProjects] = useState(initialProjects);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function fetchStats() {
      const updated = await Promise.all(
        initialProjects.map(async (project) => {
          if (
            project.github &&
            project.github.startsWith("https://github.com/")
          ) {
            try {
              const stats = await getRepoStats(project.github);
              return { ...project, stars: stats.stars, forks: stats.forks };
            } catch {
              return { ...project };
            }
          }
          return { ...project };
        })
      );
      setProjects(updated);
    }
    fetchStats();
  }, [initialProjects]);

  const handleImageError = (projectTitle: string) => {
    setImageErrors((prev) => ({ ...prev, [projectTitle]: true }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const projectVariants = {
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
    <section
      id="projects"
      ref={ref}
      className="relative min-h-screen py-20 px-4 overflow-hidden bg-background"
    >
      <LightRays />
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />

      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-foreground/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-foreground/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          y: [0, -30, 0],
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
            <span
              className={`${spaceGrotesk.className} px-4 py-2 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-full text-sm font-medium text-muted-foreground flex items-center gap-2`}
            >
              <Folder className="w-4 h-4" />
              Featured Work
            </span>
          </motion.div>

          <h2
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
              Recent Projects
            </motion.span>
          </h2>

          <p
            className={`${spaceGrotesk.className} text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto`}
          >
            Showcasing my passion for building innovative and impactful digital
            solutions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={projectVariants}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="h-full bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl overflow-hidden hover:border-foreground/20 hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-foreground/10 to-foreground/5 overflow-hidden">
                  {!imageErrors[project.title] ? (
                    <>
                      {/* Actual Image */}
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        onError={() => handleImageError(project.title)}
                      />
                      {/* Overlay on hover */}
                      <motion.div
                        className="absolute inset-0 bg-foreground/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      >
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-3 bg-background rounded-full"
                          aria-label="View GitHub"
                        >
                          <Github className="w-5 h-5" />
                        </motion.a>
                        {project.demo && (
                          <motion.a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-3 bg-background rounded-full"
                            aria-label="View Demo"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </motion.a>
                        )}
                      </motion.div>
                    </>
                  ) : (
                    <>
                      {/* Fallback: Animated background pattern */}
                      <motion.div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle, currentColor 1px, transparent 1px)",
                          backgroundSize: "20px 20px",
                        }}
                        animate={{
                          backgroundPosition: ["0% 0%", "100% 100%"],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      {/* Overlay on hover */}
                      <motion.div
                        className="absolute inset-0 bg-foreground/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      >
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-3 bg-background rounded-full"
                          aria-label="View GitHub"
                        >
                          <Github className="w-5 h-5" />
                        </motion.a>
                        {project.demo && (
                          <motion.a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-3 bg-background rounded-full"
                            aria-label="View Demo"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </motion.a>
                        )}
                      </motion.div>
                    </>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3
                      className={`${spaceGrotesk.className} text-xl font-bold mb-2 group-hover:text-foreground/80 transition-colors`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={`${spaceGrotesk.className} text-sm text-muted-foreground leading-relaxed`}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`${spaceGrotesk.className} px-3 py-1 text-xs font-medium bg-foreground/10 text-foreground/90 rounded-full`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div
                    className={`${spaceGrotesk.className} flex items-center gap-4 text-sm text-muted-foreground pt-2 border-t border-foreground/10`}
                  >
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>
                        {project.stars !== null ? project.stars : "-"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      <span>
                        {project.forks !== null ? project.forks : "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center"
        >
          <Link href="/projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${spaceGrotesk.className} group px-8 py-4 bg-foreground text-background rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2`}
            >
              <span>View All Projects</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Decorative dots */}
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
        className="absolute bottom-1/4 right-20 w-2 h-2 bg-foreground rounded-full"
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
    </section>
  );
}

export default Projects;
