import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import behtarFasalBanner from "../assets/BehtarFasalSmartFarmingApp.png";
import snakeGameBanner from "../assets/snake_game_banner_with_title_1200x500.png";
import cookbookBanner from "../assets/cookbook-banner.jpeg";
import gymgenesisBanner from "../assets/gymgenesis.jpeg";

const projects = [
  {
    title: "BehtarFasal",
    subtitle: "AI-powered farming assistant",
    description:
      "A monorepo for Pakistani farmers with an Expo mobile app and FastAPI services for crop recommendations, fertilizer and yield predictions, weather, disease detection, and farming tools.",
    highlights: [
      "Farm profiles and personalized crop planning",
      "Image-based disease detection and treatment tips",
      "Weather, chatbot, yield, fertilizer, and farming calendar tools",
    ],
    tech: [
      "React Native",
      "Expo",
      "JavaScript",
      "Python",
      "FastAPI",
      "Firebase",
      "Machine Learning",
    ],
    github: "https://github.com/devumarafzal/BehtarFasal-FYP",
    banner: behtarFasalBanner,
    accent: "from-emerald-400/40",
  },
  {
    title: "Snake Game",
    subtitle: "Swipe-controlled mobile game",
    description:
      "An Expo and React Native implementation of the classic Snake game with touch controls, score tracking, pause and restart states, and randomized fruit positions.",
    highlights: [
      "Swipe gestures and keyboard-compatible game controls",
      "Pause, resume, replay, and reload actions",
      "Randomized fruit spawning and score tracking",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Expo Router"],
    github: "https://github.com/devumarafzal/SnakeGame-ReactNative",
    banner: snakeGameBanner,
    accent: "from-lime-400/40",
  },
  {
    title: "Gym Genesis",
    subtitle: "Gym management platform",
    description:
      "A full-stack gym platform with member, trainer, and admin experiences for managing profiles, class schedules, trainer assignments, and class bookings.",
    highlights: [
      "Role-based member, trainer, and admin dashboards",
      "Class scheduling and capacity-aware bookings",
      "Gym service and lead-generation website",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "MySQL"],
    github: "https://github.com/devumarafzal/GymGenesis2",
    banner: gymgenesisBanner,
    accent: "from-orange-400/40",
  },
  {
    title: "Cook Book",
    subtitle: "Full-stack recipe application",
    description:
      "A cross-platform recipe app with an Expo frontend and Express API for browsing seeded recipes, viewing cooking details, and saving user favourites.",
    highlights: [
      "Recipe browsing and detailed cooking information",
      "User favourites stored through API endpoints",
      "PostgreSQL data with Drizzle ORM",
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Express",
      "Drizzle ORM",
      "PostgreSQL",
    ],
    github: "https://github.com/devumarafzal/Cook-Book",
    banner: cookbookBanner,
    accent: "from-rose-400/40",
  },
];

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group rounded-xl border border-gray-700/40 bg-gray-900/20 backdrop-blur overflow-hidden"
    >
      <div
        className={
          "relative h-40 sm:h-44 overflow-hidden bg-linear-to-br " +
          project.accent +
          " to-gray-950"
        }
      >
        <img
          src={project.banner}
          alt={`${project.title} project banner`}
          loading="lazy"
          className="absolute inset-[-4px] h-[calc(100%+8px)] w-[calc(100%+8px)] object-cover blur-[2px] transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.18),transparent_30%)]" />
        <div className="absolute bottom-3 left-4">
          <h3 className="text-base sm:text-lg font-semibold text-white">
            {project.title}
          </h3>
          <p className="text-xs text-[#27CBCB]">{project.subtitle}</p>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 sm:py-4 space-y-3 sm:space-y-4">
        <p className="text-gray-300 text-sm leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1 sm:gap-2 text-xs text-gray-400">
          {project.highlights.map((highlight) => (
            <span key={highlight}>• {highlight}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1 sm:gap-2">
          {project.tech
            .slice(0, expanded ? project.tech.length : 4)
            .map((tech) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-2 py-1 text-xs rounded-md bg-gray-950 border border-gray-700/40 text-gray-400"
              >
                {tech}
              </motion.span>
            ))}
          {project.tech.length > 4 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-2 py-1 text-xs rounded-md border border-gray-700/40 text-[#27CBCB] hover:bg-[#27CBCB]/10 transition-colors"
            >
              {expanded ? "− less" : "+" + (project.tech.length - 4)}
            </button>
          )}
        </div>
        <div className="flex gap-4 text-gray-400 pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={project.title + " GitHub repository"}
            className="hover:text-white transition-colors"
          >
            <FaGithub size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="px-4 sm:px-6 md:px-8 lg:p-5 space-y-6 sm:space-y-8 max-w-6xl mx-auto"
  >
    <div>
      <h2 className="text-3xl sm:text-4xl font-bold text-[#27CBCB] text-center lg:text-left">
        Things I&apos;ve Built
      </h2>
      <p className="mt-2 text-[#80978F] text-base sm:text-lg max-w-xl text-center lg:text-left mx-auto lg:mx-0">
        A few projects from my journey as a React Native developer.
      </p>
    </div>
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
      }}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
    >
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </motion.div>
    <div className="flex justify-center text-[#27CBCB]">
      <a
        href="https://github.com/devumarafzal"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 group"
      >
        <span className="relative">
          View all projects on GitHub
          <span className="absolute left-1/2 -bottom-1 h-0.5 w-0 bg-[#27CBCB] transition-all duration-300 group-hover:w-full group-hover:left-0" />
        </span>
        <ExternalLink
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </a>
    </div>
  </motion.section>
);

export default Projects;
