"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  Star,
  GitFork,
  Search,
  Filter,
  Calendar,
  Code2,
} from "lucide-react";
import { getRepoStats } from "@/lib/githubStats";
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
  category: string;
  github: string;
  demo: string;
  stars: number | null;
  forks: number | null;
  date: string;
};

function ProjectsPage() {
  const ref = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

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
        category: "Desktop",
        date: "2025",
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
        category: "Web",
        date: "2025",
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
        category: "Tool",
        github: "https://github.com/ThakurMayank5/Vector-Embeddings-in-Rust",
        demo: "",
        stars: null,
        forks: null,
        date: "2025",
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
        category: "Desktop",
        date: "2025",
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
        category: "Web",
        date: "2024",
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
        category: "Mobile",
        date: "2024",
        github: "https://github.com/ThakurMayank7/Chat-Hive",
        demo: "https://chat-hive-eight.vercel.app/",
        stars: null,
        forks: null,
      },
    ],
    []
  );

  const [allProjects, setAllProjects] = useState(initialProjects);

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
      setAllProjects(updated);
    }
    fetchStats();
  }, [initialProjects]);

  const handleImageError = (projectTitle: string) => {
    setImageErrors((prev) => ({ ...prev, [projectTitle]: true }));
  };

  const categories = ["All", "Web", "Mobile", "Desktop", "Tool"];

  const filteredProjects = allProjects.filter((project) => {
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesFilter =
      selectedFilter === "All" || project.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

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

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <span className={`${spaceGrotesk.className} px-4 py-2 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-full text-sm font-medium text-muted-foreground flex items-center gap-2`}>
              <Code2 className="w-4 h-4" />
              All Projects
            </span>
          </motion.div>

          <h1 className={`${outfit.className} text-4xl md:text-5xl lg:text-6xl font-bold mb-4`}>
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
              My Projects
            </motion.span>
          </h1>

          <p className={`${spaceGrotesk.className} text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto`}>
            A collection of {allProjects.length} projects showcasing my skills
            and passion for development
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 space-y-6"
        >
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects, tags, or technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`${spaceGrotesk.className} w-full pl-12 pr-4 py-4 bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl focus:outline-none focus:border-foreground/20 transition-colors duration-300 text-foreground placeholder:text-muted-foreground`}
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className={`${spaceGrotesk.className} flex items-center gap-2 text-sm text-muted-foreground`}>
              <Filter className="w-4 h-4" />
              <span>Filter by:</span>
            </div>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedFilter(category)}
                className={`${spaceGrotesk.className} px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  selectedFilter === category
                    ? "bg-foreground text-background"
                    : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Results Count */}
          <p className={`${spaceGrotesk.className} text-center text-sm text-muted-foreground`}>
            Showing {filteredProjects.length} of {allProjects.length} projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            ref={ref}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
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
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4 z-10">
                          <span className={`${spaceGrotesk.className} px-3 py-1 text-xs font-medium bg-background/90 backdrop-blur-sm text-foreground rounded-full`}>
                            {project.category}
                          </span>
                        </div>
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
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4 z-10">
                          <span className={`${spaceGrotesk.className} px-3 py-1 text-xs font-medium bg-background/90 backdrop-blur-sm text-foreground rounded-full`}>
                            {project.category}
                          </span>
                        </div>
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
                        </motion.div>
                      </>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className={`${spaceGrotesk.className} text-xl font-bold mb-2 group-hover:text-foreground/80 transition-colors`}>
                        {project.title}
                      </h3>
                      <p className={`${spaceGrotesk.className} text-sm text-muted-foreground leading-relaxed`}>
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

                    {/* Stats and Date */}
                    <div className="flex items-center justify-between pt-2 border-t border-foreground/10">
                      <div className={`${spaceGrotesk.className} flex items-center gap-4 text-sm text-muted-foreground`}>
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
                      <div className={`${spaceGrotesk.className} flex items-center gap-1 text-xs text-muted-foreground`}>
                        <Calendar className="w-3 h-3" />
                        <span>{project.date}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-foreground/5 rounded-full flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className={`${outfit.className} text-xl font-semibold mb-2`}>No projects found</h3>
            <p className={`${spaceGrotesk.className} text-muted-foreground`}>
              Try adjusting your search or filter criteria
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default ProjectsPage;