import { ArrowRight, ExternalLink, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Award, Zap, Play, Eye, Calendar, Users, X } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Retro Shooter",
    category: "Game Development",
    description: "A fast-paced, retro-style first-person shooter built with custom mechanics and old-school aesthetics.",
    image: "/projects/retro-shooter.png", 
    tags: ["C#", "Unity", "Retro Graphics", "Sound Design"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "from-red-500 to-orange-600",
    highlights: ["Custom Weapon System", "Retro HUD", "Synthwave Soundtrack"]
  },
  {
    id: 2,
    title: "Horror Escape",
    category: "Game Development",
    description: "A Horror house where you dont know what to do.",
    image: "/projects/horrorgame.png", 
    tags: ["C#", "Unity", "Dark Graphics", "Sound Design"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "from-red-500 to-orange-600",
    highlights: ["NO weapons", "subconscious mind", "Horror soundtrack"]
  },
  {
    id: 3,
    title: "Decrypt-X",
    category: "Game Development",
    description: "This is the game about Decoding using ciphers and all about computers",
    image: "/projects/decrypter.png", 
    tags: ["Python", "Classes", "Text-based", "Educational"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "from-red-500 to-orange-600",
    highlights: ["NO weapons", "subconscious mind", "Horror soundtrack"]
  },
  {
    id: 4,
    title: "Tooth Gems Business Site",
    category: "Web Development",
    description: "A professional business website created for my father's tooth gems business, featuring payment integration.",
    image: "/projects/tooth-gems.png",
    tags: ["HTML", "CSS", "E-commerce", "Business"],
    demoUrl: "#",
    githubUrl: "#",
    accentColor: "from-blue-500 to-cyan-600",
    highlights: ["Payment Setup", "Product Showcase", "Responsive Design"]
  },
  {
    id: 5,
    title: "Python based Ransomware",
    category: "Software Development",
    description: "A hacking tool",
    image: "/projects/ransomware.png",
    tags: ["Python", "Classes", "Software", "Hacking"],
    demoUrl: "#",
    githubUrl: "#",
    accentColor: "from-red-500 to-purple-600",
    highlights: ["File Setup", "Encrypting and Decrypting", "Responsive Design"]
  },
  {
    id: 6,
    title: "Windows Calculator",
    category: "Software Development",
    description: "A simple calculator for your daily use.",
    image: "/projects/calculator.png", 
    tags: ["Python", "Classes", "Themes"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "from-red-500 to-orange-600",
    highlights: ["Scientific", "Mathematical", "Conversion"]
  }
];

const categoryColors = {
  "Game Development": "from-emerald-500/20 to-teal-600/20 text-emerald-600 border-emerald-500/30",
  "Web Development": "from-purple-500/20 to-indigo-600/20 text-purple-600 border-purple-500/30",
  "Software Development": "from-blue-500/20 to-cyan-600/20 text-blue-600 border-blue-500/30"
};

export const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  const categories = ["All", ...new Set(projects.map(project => project.category))];

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setShowAll(false);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <section 
      id="projects" 
      className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
      ref={sectionRef}
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            My Projects
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Project <span className="text-primary">Portfolio</span>
          </h2>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilterChange(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium border transition-all ${
                activeFilter === category
                  ? "bg-primary text-white"
                  : "bg-background text-muted-foreground border-border hover:border-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {displayedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-card border rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative h-48">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${categoryColors[project.category] || "bg-gray-500/20"}`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a href={project.demoUrl} className="flex-1 bg-primary text-white text-center py-2 rounded-lg text-sm">Demo</a>
                    <a href={project.githubUrl} className="p-2 border rounded-lg"><Github size={18} /></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};