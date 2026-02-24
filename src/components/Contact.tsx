import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter mb-6">
          Let's build something together.
        </h2>
        <p className="text-xl text-white/60 mb-12">
          Feel free to reach out if you're looking for a developer, have a
          question, or just want to connect.
        </p>

        <a
          href="mailto:hello@example.com"
          className="inline-flex items-center gap-2 bg-emerald-500 text-black px-8 py-4 rounded-full font-medium hover:bg-emerald-400 transition-colors text-lg"
        >
          Say Hello
          <ArrowRight className="w-5 h-5" />
        </a>
      </motion.div>
    </section>
  );
}
