import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaPauseCircle } from "react-icons/fa";
import { FiX } from "react-icons/fi";

const DEFAULT_GITHUB_URL = "https://github.com/Amar-H-G";

/**
 * Modal shown when a project or case study does not have an active live demo.
 */
export default function DemoUnavailableModal({
  isOpen,
  title,
  githubUrl,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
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
              onClick={onClose}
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
                {title && (
                  <p className="text-xs text-indigo-300 font-medium">{title}</p>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
              This service is currently stopped by the owner. You can explore
              the source code and project repositories by visiting my GitHub
              account.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={githubUrl || DEFAULT_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition shadow-lg shadow-indigo-500/20"
              >
                <FaGithub className="w-4 h-4" />
                View on GitHub
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 text-sm font-medium transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
