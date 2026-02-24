import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, Github, Database, BrainCircuit, Code, PenTool } from "lucide-react";

// Mock data for projects in each category
const CATEGORY_DATA: Record<string, any> = {
  "web-dev": {
    title: "Web Development",
    icon: Code,
    description: "A selection of my web development projects, ranging from landing pages to full-stack applications.",
    projects: [
      {
        id: "cafe-webapp",
        title: "Cafe Web App",
        description: "A modern and responsive cafe website featuring an elegant menu display, online ordering system, and seamless user experience.",
        image: "/images/Web Dev images/cafe.png",
        tags: ["HTML", "CSS", "JavaScript"],
        links: [
          { name: "GitHub", url: "https://github.com/shehrozrashid52/cafe_webapp/tree/main", icon: Github }
        ]
      },
      {
        id: "ecommerce",
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce solution with real-time inventory, secure payments, and an intuitive admin dashboard.",
        image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=800&auto=format&fit=crop",
        tags: ["React", "Node.js", "Tailwind", "Stripe"],
        links: [
          { name: "Live Site", url: "#", icon: ExternalLink },
          { name: "GitHub", url: "#", icon: Github }
        ]
      },
      {
        id: "portfolio",
        title: "Personal Portfolio",
        description: "A modern, responsive portfolio website built with React and Tailwind CSS.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
        tags: ["React", "Tailwind", "Framer Motion"],
        links: [
          { name: "Live Site", url: "#", icon: ExternalLink },
          { name: "GitHub", url: "#", icon: Github }
        ]
      }
    ]
  },
  "data-analysis": {
    title: "Data Analysis",
    icon: Database,
    description: "Projects focused on extracting insights from complex datasets using statistical methods and visualization tools.",
    projects: [
      {
        id: "sales-dashboard",
        title: "Sales Analytics Dashboard",
        description: "Interactive dashboard for visualizing sales trends, customer demographics, and regional performance.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        tags: ["Python", "Pandas", "Tableau"],
        links: [
          { name: "View Dashboard", url: "#", icon: ExternalLink },
          { name: "GitHub", url: "#", icon: Github }
        ]
      },
      {
        id: "market-research",
        title: "Market Research Analysis",
        description: "Comprehensive analysis of market trends using web scraping and NLP techniques.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
        tags: ["Python", "BeautifulSoup", "NLTK"],
        links: [
          { name: "Read Report", url: "#", icon: ExternalLink },
          { name: "GitHub", url: "#", icon: Github }
        ]
      }
    ]
  },
  "ai-projects": {
    title: "AI Projects",
    icon: BrainCircuit,
    description: "Machine learning models and AI applications built to solve real-world problems.",
    projects: [
      {
        id: "churn-prediction",
        title: "Customer Churn Prediction",
        description: "Machine learning model to predict customer churn based on historical data and behavioral patterns.",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop",
        tags: ["Scikit-Learn", "Python", "Streamlit"],
        links: [
          { name: "Streamlit App", url: "#", icon: ExternalLink },
          { name: "Hugging Face", url: "#", icon: BrainCircuit },
          { name: "GitHub", url: "#", icon: Github }
        ]
      },
      {
        id: "image-classifier",
        title: "Medical Image Classifier",
        description: "Deep learning model for classifying medical images to assist in early diagnosis.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
        tags: ["PyTorch", "Python", "FastAPI"],
        links: [
          { name: "Streamlit App", url: "#", icon: ExternalLink },
          { name: "Hugging Face", url: "#", icon: BrainCircuit },
          { name: "GitHub", url: "#", icon: Github }
        ]
      }
    ]
  },
  "graphic-design": {
    title: "Graphic Design",
    icon: PenTool,
    description: "A collection of my design work, including brand identities, UI/UX designs, and illustrations.",
    projects: [
      {
        id: "brand-identity",
        title: "Tech Startup Brand Identity",
        description: "Complete brand identity design including logo, typography, color palette, and marketing materials.",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
        tags: ["Illustrator", "Photoshop", "Figma"],
        links: [
          { name: "Behance", url: "#", icon: ExternalLink }
        ]
      },
      {
        id: "app-ui",
        title: "Fitness App UI/UX",
        description: "User interface and experience design for a mobile fitness tracking application.",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
        tags: ["Figma", "UI/UX", "Prototyping"],
        links: [
          { name: "Figma Prototype", url: "#", icon: ExternalLink }
        ]
      }
    ]
  }
};

export default function ProjectCategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = categoryId ? CATEGORY_DATA[categoryId] : null;

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 px-6">
        <h1 className="text-4xl font-semibold mb-4">Category Not Found</h1>
        <Link to="/" className="text-emerald-500 hover:text-emerald-400 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const Icon = category.icon;

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-500">
            <Icon className="w-8 h-8" />
          </div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">{category.title}</h1>
        </div>
        <p className="text-xl text-white/60 max-w-2xl">{category.description}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {category.projects.map((project: any, index: number) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative flex flex-col rounded-2xl bg-[#0a0a0a] border border-white/5 overflow-hidden hover:border-white/10 transition-colors"
          >
            <div className="aspect-[16/9] overflow-hidden bg-white/5 relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
              <p className="text-white/60 mb-6 flex-grow">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mt-auto pt-6 border-t border-white/5">
                {project.links.map((link: any, i: number) => {
                  const LinkIcon = link.icon;
                  return (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-emerald-400 transition-colors"
                    >
                      <LinkIcon className="w-4 h-4" />
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
