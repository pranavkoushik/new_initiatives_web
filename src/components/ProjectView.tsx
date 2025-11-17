import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { projectsData } from '../data/projects';

interface ProjectViewProps {
  category: string;
  onBack: () => void;
}

const categoryTitles: Record<string, string> = {
  'ai-automation': 'AI & Automation',
  'product-innovation': 'Product Innovation',
  'taskify-insta': 'Taskify / Insta',
};

export function ProjectView({ category, onBack }: ProjectViewProps) {
  const projects = projectsData[category as keyof typeof projectsData] || [];
  const [activeProject, setActiveProject] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Update active project based on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const containerTop = containerRef.current.offsetTop;
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate which project is currently in view
      const scrollPastContainer = scrollTop - containerTop + windowHeight / 2;
      const projectIndex = Math.floor(scrollPastContainer / windowHeight);
      setActiveProject(Math.max(0, Math.min(projectIndex, projects.length - 1)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [projects.length]);

  const scrollToProject = (index: number) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const scrollTo = containerTop + (index * window.innerHeight);
    window.scrollTo({ top: scrollTo, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background gradient - FIXED so it stays visible */}
      <div className="fixed inset-0 bg-black pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[40%] h-[60%] bg-gradient-to-bl from-purple-500/40 via-purple-400/20 to-transparent"></div>
        <div className="absolute top-0 right-0 w-[35%] h-[50%] bg-gradient-to-bl from-white/25 via-white/10 to-transparent"></div>
      </div>

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-6 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* Project Pills - Horizontal Navigation with transparent background */}
      <div className="fixed top-20 left-0 right-0 z-40 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-6 py-6">
          <div className="flex gap-4 overflow-x-auto justify-center">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => scrollToProject(index)}
                className={`px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                  activeProject === index
                    ? 'bg-white text-black'
                    : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white border border-white/10'
                }`}
              >
                {project.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PROJECTS - Start immediately without hero section */}
      <div 
        ref={containerRef}
        className="relative pt-40"
      >
        {projects.map((project, index) => (
          <div key={project.id} className="min-h-screen py-20 flex items-center justify-center px-6">
            <ProjectCard
              project={project}
              index={index}
              total={projects.length}
              isActive={activeProject === index}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: any;
  index: number;
  total: number;
  isActive: boolean;
}

function ProjectCard({ project, index, total, isActive }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false, margin: "-100px" }}
      className="w-full max-w-5xl relative z-10"
    >
      <div className={`
        bg-[#0d1117] border border-white/10 rounded-3xl p-10
        transition-all duration-300
        ${isActive ? 'shadow-2xl shadow-purple-500/10 border-purple-500/20' : 'shadow-lg'}
      `}>
        {/* Project Header */}
        <div className="mb-8 pb-6 border-b border-white/10">
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-blue-400 text-sm">{project.number}</span>
            <span className="text-white/40 text-sm">///</span>
            <span className="text-white/40 text-sm uppercase tracking-wider">
              {project.subtitle}
            </span>
          </div>
          <h3 className="text-white text-3xl">
            {project.title}
          </h3>
        </div>

        {/* Project Description */}
        <p className="text-white/70 text-lg leading-relaxed mb-8">
          {project.description}
        </p>

        {/* Workflow Image */}
        <div className="mb-8 rounded-2xl overflow-hidden border border-white/20">
          <ImageWithFallback
            src={project.workflowImage}
            alt={`${project.title} workflow`}
            className="w-full h-64 object-cover"
          />
        </div>



        {/* Team and Link Section */}
        <div className="flex items-center justify-between pt-6 border-t border-white/10">
          <div>
            <p className="text-white/50 text-sm mb-2">Team Members</p>
            <div className="flex flex-wrap gap-2">
              {project.team.map((member: string, idx: number) => (
                <div
                  key={idx}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full"
                >
                  <span className="text-white/80 text-sm">{member}</span>
                </div>
              ))}
            </div>
          </div>
          <a
            href={project.sheetsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <span className="text-white text-sm">View Sheet</span>
            <ExternalLink className="w-4 h-4 text-white" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}