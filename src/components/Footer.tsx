export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
      <p>© {new Date().getFullYear()} Sheroz Rashid. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white transition-colors">
          Twitter
        </a>
        <a href="#" className="hover:text-white transition-colors">
          LinkedIn
        </a>
        <a href="#" className="hover:text-white transition-colors">
          GitHub
        </a>
      </div>
    </footer>
  );
}
