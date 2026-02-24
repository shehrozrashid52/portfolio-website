import { motion } from "motion/react";
import { ArrowRight, Code, Database, BrainCircuit, PenTool } from "lucide-react";
import { Link } from "react-router-dom";

const PROJECT_CATEGORIES = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Full-stack applications, responsive websites, and interactive user interfaces.",
    icon: Code,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    count: "12+ Projects",
    link: "/projects/web-dev"
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description: "Data visualization, statistical modeling, and actionable business insights.",
    icon: Database,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    count: "8+ Projects",
    link: "/projects/data-analysis"
  },
  {
    id: "ai-projects",
    title: "AI Projects",
    description: "Machine learning models, predictive analytics, and AI integrations.",
    icon: BrainCircuit,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    count: "5+ Projects",
    link: "/projects/ai-projects"
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Brand identity, UI/UX design, and digital illustrations.",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
    count: "15+ Projects",
    link: "/projects/graphic-design"
  }
];

export default function Projects() {
  return (
    <section id="work" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
          My Expertise
        </h2>
        <p className="text-white/60 max-w-xl">
          Explore my diverse portfolio across different domains, showcasing my skills in development, data, AI, and design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {PROJECT_CATEGORIES.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={category.link}
                className="group relative flex flex-col rounded-3xl bg-[#0a0a0a] border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-500 h-full"
              >
                <div className="aspect-[16/9] overflow-hidden bg-white/5 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-6 left-6 z-20">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-4 flex flex-col flex-grow relative z-20 -mt-8">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-semibold">{category.title}</h3>
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <p className="text-white/60 text-sm mb-6 flex-grow">
                    {category.description}
                  </p>

                  <div className="mt-auto">
                    <span className="text-xs font-mono px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 inline-block">
                      {category.count}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
