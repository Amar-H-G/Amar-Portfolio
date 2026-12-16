// components/Projects.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaMobileAlt,
  FaGlobe,
  FaGithub,
  FaStar,
} from "react-icons/fa";
import projects from "../Data/projects";
import DemoUnavailableModal from "./DemoUnavailableModal";

/* ================= FEATURED PROJECTS ================= */
/* Order: ShopFlow, MaidFort, JobGraph, NBD */

const featuredProjects = [
  {
    title: "ShopFlow: Multi-Tenant WhatsApp Automation SaaS",
    tagline: "WhatsApp automation platform for businesses.",
    isFeatured: true,
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Cloudinary",
      "Razorpay",
      "Meta Graph API",
    ],
    description:
      "Built a multi-tenant MERN SaaS that automates WhatsApp workflows for businesses via the Meta Graph API, covering contacts, campaigns, auto-replies, orders, billing, and analytics. Implemented secure REST APIs with JWT authentication, role-based access control, and centralized error handling.",
    demoLink: "https://softflow-saas.vercel.app/client-admin/dashboard",
  },
  {
    title: "Maidfort – Service Provider App",
    type: "mobile",
    isFeatured: true,
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Pusher", "Socket.io", "OneSignal", "REST API"],
    bullets: [
      "Service provider-facing mobile app for managing bookings and tasks.",
      "Real-time job notifications via OneSignal push notifications.",
      "Live chat & status updates powered by Pusher and Socket.io.",
    ],
    demoLink: "https://play.google.com/store/apps/details?id=com.maidfortworker",
  },
  {
    title: "Maidfort – Customer App",
    type: "mobile",
    isFeatured: true,
    duration: "2026 · OriginateSoft Pvt. Ltd.",
    tech: ["React Native", "Pusher", "Socket.io", "OneSignal", "REST API"],
    bullets: [
      "Customer-facing app to browse, book, and track home services.",
      "Real-time booking status with live provider tracking.",
      "Integrated OneSignal for order and delivery alerts.",
    ],
    demoLink: "https://play.google.com/store/apps/details?id=com.maidfortuser",
  },
  {
    title: "JobGraph: Graph-Native Job Matching Platform",
    tagline: "Skill-based job recommendations using graph traversal.",
    isFeatured: true,
    tech: ["React", "Node.js", "Express.js", "CognoDB"],
    description:
      "Developed a full-stack job matching platform linking candidates, skills, companies, and locations with multi-hop graph traversal for skill-based recommendations.",
    demoLink: "https://jobgraph-kappa.vercel.app/",
  },
  {
    title: "NBD Fashion – NearByDress",
    type: "web",
    isFeatured: true,
    duration: "2026 – 1st phase completed",
    tech: ["React.js", "Node.js", "MongoDB", "Redux", "Nginx", "Express.js"],
    bullets: [
      "Full-stack fashion e-commerce platform with role-based architecture.",
      "Integrated Seller CRM and Admin CRM with separate dashboards.",
      "Production-deployed with Nginx reverse proxy and MongoDB Atlas.",
    ],
    demoLink: "https://near-by-dress.vercel.app/",
  },
];

/* ================= PROFESSIONAL & PRODUCTION APPS ================= */

const professionalApps = [
  {
    title: "Riitii",
    type: "mobile",
    duration: "Production App · Company Work",
    tech: [
      "React Native",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "Redux",
      "Expo",
      "React Navigation",
    ],
    description:
      "Built cross-platform mobile and web features for a live product used by real users using React Native, React.js, Node.js, and Express.js, with Firebase, JWT, and MongoDB.",
    demoLink:
      "https://play.google.com/store/apps/details?id=com.riitii.app&hl=en_IN",
    isCompanyWork: true,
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
    demoLink: "https://play.google.com/store/apps/details?id=com.ospltruetiesdating",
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

        {/* ================= FEATURED PROJECTS ================= */}
        <div className="mt-8 mb-14">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <FaStar className="text-amber-400 text-xl" />
            <h3 className="text-xl sm:text-2xl font-semibold">
              Featured Projects
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Demos Highlighted
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                onUnavailableDemo={setUnavailableProject}
              />
            ))}
          </div>
        </div>

        {/* ================= PROFESSIONAL & PRODUCTION APPS ================= */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <FaMobileAlt className="text-indigo-400 text-xl" />
            <h3 className="text-xl sm:text-2xl font-semibold">
              Production &amp; Mobile Apps
            </h3>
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
      <DemoUnavailableModal
        isOpen={Boolean(unavailableProject)}
        title={unavailableProject?.title}
        githubUrl={unavailableProject?.githubLink}
        onClose={() => setUnavailableProject(null)}
      />
    </section>
  );
}

/* ================= PROJECT CARD ================= */

function ProjectCard({ project, onUnavailableDemo }) {
  const hasLiveDemo = Boolean(project.demoLink && project.demoLink !== "#");
  const isDeployedLive =
    hasLiveDemo && !project.demoLink.includes("github.com");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`
        bg-[#12172b]
        border rounded-2xl
        p-6 sm:p-8
        shadow-xl
        transition duration-300
        flex flex-col
        ${
          isDeployedLive
            ? "border-emerald-400/35 hover:border-emerald-400/70"
            : "border-white/15 hover:border-indigo-400/40"
        }
      `}
    >
      {/* Optional Screenshot */}
      {project.screenshot && (
        <div className="mb-4 overflow-hidden rounded-xl border border-white/10">
          <img
            src={project.screenshot}
            alt={project.title}
            className="w-full h-44 object-cover"
          />
        </div>
      )}

      {/* Title + badge row */}
      <div className="flex items-start justify-between gap-2 mb-1">
        <h4 className="text-xl font-semibold">{project.title}</h4>
        <div className="flex items-center gap-1.5 shrink-0">
          {project.isFeatured && (
            <span className="text-xs bg-amber-500/15 border border-amber-400/40 text-amber-300 px-2 py-0.5 rounded-full">
              Featured
            </span>
          )}
          {isDeployedLive && (
            <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 px-2.5 py-0.5 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
        </div>
      </div>

      {project.tagline && (
        <p className="text-sm text-indigo-300 font-medium mb-1">
          {project.tagline}
        </p>
      )}

      {project.duration && (
        <p className="text-sm text-white/50 mb-3">{project.duration}</p>
      )}

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-4 mt-1">
        {project.tech.map((tech, idx) => (
          <span
            key={idx}
            className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Description or Bullets */}
      {project.description ? (
        <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>
      ) : (
        <ul className="space-y-2 text-sm sm:text-base text-white/80 mb-5 flex-1">
          {project.bullets?.map((point, idx) => (
            <li key={idx} className="flex">
              <span className="mr-2 text-indigo-400">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-3 mt-auto">
        {hasLiveDemo ? (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isDeployedLive
                ? "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 text-sm font-medium transition shadow-sm shadow-emerald-500/10"
                : "inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition"
            }
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onUnavailableDemo(project)}
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition cursor-pointer"
          >
            <FaExternalLinkAlt />
            Live Demo
          </button>
        )}

        {project.githubLink && !project.isCompanyWork && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white/85 text-sm font-medium transition"
          >
            <FaGithub />
            GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}
