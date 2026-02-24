import { motion } from "motion/react";

export default function Journey() {
  return (
    <section id="journey" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
          My Journey
        </h2>
        <p className="text-white/60 max-w-xl">
          The story of my education, growth, and passion for technology.
        </p>
      </div>

      <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-8">
        {/* Education 1 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative pl-8 md:pl-12"
        >
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <div className="mb-1 text-sm font-mono text-emerald-500">2024 - Present</div>
          <h3 className="text-2xl font-semibold mb-2">Bachelor of Engineering in Artificial Intelligence</h3>
          <h4 className="text-lg text-white/80 mb-4">Sir Syed University Of Engineering And Technology</h4>
          <p className="text-white/60 leading-relaxed">
            Currently pursuing my B.E. in Artificial Intelligence. Driven by the rapid advancements in technology, I am dedicated to expanding my knowledge in AI, Web Development, Digital Marketing, and Graphic Designing. This program is shaping my strong problem-solving skills and leadership qualities with a commitment to innovation.
          </p>
        </motion.div>

        {/* Education 2 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative pl-8 md:pl-12"
        >
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white/20" />
          <div className="mb-1 text-sm font-mono text-white/40">2022 - 2024</div>
          <h3 className="text-2xl font-semibold mb-2">Intermediate in Pre-Engineering</h3>
          <h4 className="text-lg text-white/80 mb-4">Government National College</h4>
          <p className="text-white/60 leading-relaxed">
            Developed a solid analytical mindset and foundational knowledge in mathematics and physics, which paved the way for my engineering journey.
          </p>
        </motion.div>

        {/* Education 3 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative pl-8 md:pl-12"
        >
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white/20" />
          <div className="mb-1 text-sm font-mono text-white/40">2020 - 2022</div>
          <h3 className="text-2xl font-semibold mb-2">Matriculation in Computer Science</h3>
          <h4 className="text-lg text-white/80 mb-4">Trueman School System</h4>
          <p className="text-white/60 leading-relaxed">
            My journey in technology began here with a deep curiosity for how things work, building a strong foundation in computer science principles.
          </p>
        </motion.div>

        {/* Certifications & Extracurriculars */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative pl-8 md:pl-12 pt-8"
        >
          <div className="absolute -left-[5px] top-10 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
          <h3 className="text-2xl font-semibold mb-4">Certifications & Community</h3>
          <p className="text-white/60 leading-relaxed mb-6">
            Along the way, I've actively expanded my skill set through various certifications. I completed an English Access Microscholarship Program at NED University (2021-2023), which honed my communication skills. My passion for tech led me to complete basic courses in Artificial Intelligence and Graphic Designing at MAH Solutions in late 2023. Recently, I further diversified my expertise by completing Web Development and Digital Marketing courses at NED University (Dec 2024 - Jan 2025).
          </p>
          <p className="text-white/60 leading-relaxed">
            Beyond academics, I believe in community and leadership. I am a proud member of the Pak US Alumni Network (PUAN) and the Karachi Astronomer Society (KAS). I've also volunteered at Lincoln Corner Karachi and various Expo Center events, which has shaped my critical thinking, leadership, and adaptability. I'm also a sports enthusiast, enjoying chess and cricket.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
