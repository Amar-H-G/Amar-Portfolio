// components/Projects.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaMobileAlt,
  FaGlobe,
  FaGithub,
  FaPauseCircle,
} from "react-icons/fa";
import { FiX } from "react-icons/fi";
import projects from "../Data/projects";

const GITHUB_PROFILE_URL = "https://github.com/Amar-H-G";

/* ================= PROFESSIONAL APPS (OriginateSoft) ================= */

const professionalApps = [
  {
    title: "Maidfort – Service Provider App",
    type: "mobile",
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Pusher", "Socket.io", "OneSignal", "REST API"],
    bullets: [
      "Service provider-facing mobile app for managing bookings and tasks.",
      "Real-time job notifications via OneSignal push notifications.",
      "Live chat & status updates powered by Pusher and Socket.io.",
    ],
    demoLink: null,
  },
  {
    title: "Maidfort – Customer App",
    type: "mobile",
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Pusher", "Socket.io", "OneSignal", "REST API"],
    bullets: [
      "Customer-facing app to browse, book, and track home services.",
      "Real-time booking status with live provider tracking.",
      "Integrated OneSignal for order and delivery alerts.",
    ],
    demoLink: null,
  },
  {
    title: "Urban – Service Marketplace (Customer)",
    type: "mobile",
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Socket.io", "OneSignal", "Video SDK", "REST API"],
    bullets: [
      "Customer-side app for urban home services marketplace.",
      "In-app video consultation using Video SDK integration.",
      "Real-time service tracking and push notification alerts.",
    ],
    demoLink: null,
  },
  {
    title: "Urban – Service Marketplace (Provider)",
    type: "mobile",
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Socket.io", "OneSignal", "Video SDK", "REST API"],
    bullets: [
      "Provider-side app to manage and accept service requests.",
      "Live order queue with real-time Socket.io event sync.",
      "Video SDK for virtual consultations with customers.",
    ],
    demoLink: null,
  },
  {
    title: "Truties – Dating App",
    type: "mobile",
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Pusher", "Socket.io", "OneSignal", "Video SDK"],
    bullets: [
      "Feature-rich dating platform with real-time match & chat.",
      "Live messaging and typing indicators using Pusher channels.",
      "Video calling functionality via Video SDK for connected users.",
    ],
    demoLink: null,
  },
  {
    title: "GroceryWalle – Grocery Delivery App",
    type: "mobile",
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Socket.io", "OneSignal", "REST API"],
    bullets: [
      "On-demand grocery delivery app with live order tracking.",
      "Push notifications for order confirmation and delivery updates.",
      "Real-time delivery status sync via Socket.io.",
    ],
    demoLink: null,
  },
];

/* ================= WEB PROJECTS ================= */

const webProjects = [
  {
    title: "NBD Fashion – NearByDress",
    type: "web",
    duration: "2026 – 1st phase completed",
    tech: ["React.js", "Node.js", "MongoDB", "Redux", "Nginx", "Express.js"],
    bullets: [
      "Full-stack fashion e-commerce platform with role-based architecture.",
      "Integrated Seller CRM and Admin CRM with separate dashboards.",
      "Production-deployed with Nginx reverse proxy and MongoDB Atlas.",
    ],
    demoLink: "https://near-by-dress.vercel.app/",
    badge: "Live",
  },
  {
    title: "VYRA Connect – Video Platform",
    type: "web",
    duration: "Ongoing",
    tech: ["React.js", "Node.js", "WebRTC", "Socket.io", "MongoDB"],
    bullets: [
      "Real-time video calling and group chat platform.",
      "Public and private rooms with scalable WebRTC signaling.",
      "Socket.io powered live messaging and room management.",
    ],
    demoLink: null,
  },
];

/* ================= OTHER PERSONAL PROJECTS ================= */

export default function Projects() {
  const [unavailableProject, setUnavailableProject] = useState(null);

  useEffect(() => {
    if (!unavailableProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setUnavailableProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [unavailableProject]);

  return (
    <section className="relative w-full px-4 sm:px-6 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        {/* ================= HEADING ================= */}
        <h2 className="text-3xl sm:text-4xl font-bold text-start sm:pb-4 border-b border-white/20">
          Projects
        </h2>

        {/* ================= PROFESSIONAL APPS ================= */}
        <div className="mt-8 mb-14">
          <div className="flex items-center gap-3 mb-6">
            <FaMobileAlt className="text-indigo-400 text-xl" />
            <h3 className="text-xl sm:text-2xl font-semibold">
              Professional Mobile Apps
            </h3>
            <span className="text-xs bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 px-3 py-1 rounded-full">
              OriginateSoft Pvt. Ltd.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {professionalApps.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                onUnavailableDemo={setUnavailableProject}
              />
            ))}
          </div>
        </div>

        {/* ================= WEB PROJECTS ================= */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <FaGlobe className="text-indigo-400 text-xl" />
            <h3 className="text-xl sm:text-2xl font-semibold">
              Web Projects
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {webProjects.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                onUnavailableDemo={setUnavailableProject}
              />
            ))}
          </div>
        </div>

        {/* ================= OTHER PROJECTS ================= */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-6">
            Other Projects
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                onUnavailableDemo={setUnavailableProject}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ================= UNAVAILABLE DEMO POPUP ================= */}
      <AnimatePresence>
        {unavailableProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setUnavailableProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-unavailable-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-[#12172b] border border-white/20 p-6 sm:p-7 shadow-2xl text-white"
            >
              <button
                type="button"
                onClick={() => setUnavailableProject(null)}
                aria-label="Close popup"
                className="absolute top-4 right-4 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                  <FaPauseCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4
                    id="demo-unavailable-title"
                    className="text-lg font-semibold text-white"
                  >
                    Live Demo Paused
                  </h4>
                  <p className="text-xs text-indigo-300 font-medium">
                    {unavailableProject.title}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
                This service is currently stopped by the owner. You can explore
                the source code and project repositories by visiting my GitHub
                account.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={unavailableProject.githubLink || GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition shadow-lg shadow-indigo-500/20"
                >
                  <FaGithub className="w-4 h-4" />
                  View on GitHub
                </a>
                <button
                  type="button"
                  onClick={() => setUnavailableProject(null)}
                  className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 text-sm font-medium transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ================= PROJECT CARD ================= */

function ProjectCard({ project, onUnavailableDemo }) {
  const isDemoStopped = project.demoLink === "#";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="
        bg-[#12172b]
        border border-white/15
        rounded-2xl
        p-6 sm:p-8
        shadow-xl
        transition duration-300
        hover:border-indigo-400/40
        flex flex-col
      "
    >
      {/* Title + badge row */}
      <div className="flex items-start justify-between gap-2 mb-1">
        <h4 className="text-xl font-semibold">{project.title}</h4>
        {project.badge && (
          <span className="shrink-0 text-xs bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 px-2 py-0.5 rounded-full">
            {project.badge}
          </span>
        )}
      </div>

      <p className="text-sm text-white/50 mb-3">{project.duration}</p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, idx) => (
          <span
            key={idx}
            className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Bullets */}
      <ul className="space-y-2 text-sm sm:text-base text-white/80 mb-4 flex-1">
        {project.bullets.map((point, idx) => (
          <li key={idx} className="flex">
            <span className="mr-2 text-indigo-400">•</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Demo link */}
      {project.demoLink &&
        (isDemoStopped ? (
          <button
            type="button"
            onClick={() => onUnavailableDemo(project)}
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition mt-auto self-start cursor-pointer"
          >
            <FaExternalLinkAlt />
            Live Demo
          </button>
        ) : (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition mt-auto self-start"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        ))}
    </motion.div>
  );
}
