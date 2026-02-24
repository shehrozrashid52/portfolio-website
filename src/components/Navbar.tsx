import { motion } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-[#050505]/80 backdrop-blur-md border-b border-white/5"
    >
      <Link to="/" className="font-mono text-sm tracking-wider uppercase font-medium">
        Sheroz<span className="text-emerald-500">.</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
        <a href="/#work" className="hover:text-white transition-colors">
          Work
        </a>
        <a href="/#journey" className="hover:text-white transition-colors">
          Journey
        </a>
        <a href="/#skills" className="hover:text-white transition-colors">
          Skills
        </a>
        <a href="/#contact" className="hover:text-white transition-colors">
          Contact
        </a>
      </div>

      <div className="flex items-center gap-4 text-white/60">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-white transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-white transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </a>
        <a
          href="mailto:hello@example.com"
          className="hover:text-white transition-colors"
        >
          <Mail className="w-5 h-5" />
        </a>
      </div>
    </motion.nav>
  );
}
