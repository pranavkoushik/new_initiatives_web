import { motion } from 'motion/react';
import { Bot, Rocket, FileText } from 'lucide-react';

interface LandingSectionProps {
  onSelectCategory: (category: string) => void;
}

const categories = [
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description: 'Leveraging artificial intelligence to revolutionize recruitment workflows',
    icon: Bot,
  },
  {
    id: 'product-innovation',
    title: 'Product Innovation',
    description: 'Building next-generation solutions for the future of talent acquisition',
    icon: Rocket,
  },
  {
    id: 'taskify-insta',
    title: 'Taskify / Insta',
    description: 'Streamlined task management and instant collaboration platform',
    icon: FileText,
  },
];

export function LandingSection({ onSelectCategory }: LandingSectionProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background - Mostly black with purple-white gradient in right corner (35-40%) */}
      <div className="absolute inset-0 bg-black">
        {/* Larger gradient in right corner (35-40% of width) */}
        <div className="absolute top-0 right-0 w-[40%] h-[60%] bg-gradient-to-bl from-purple-500/40 via-purple-400/20 to-transparent"></div>
        <div className="absolute top-0 right-0 w-[35%] h-[50%] bg-gradient-to-bl from-white/25 via-white/10 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        {/* Header - Simplified "Joveo" text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <div className="max-w-3xl">
            <p className="text-white text-4xl mb-12">
              Joveo
            </p>
            <h1 className="text-white text-6xl mb-6 tracking-tight">
              New Initiatives Team
            </h1>
            <p className="text-white/70 text-xl leading-relaxed max-w-2xl">
              Our New Initiatives team pioneers cutting-edge solutions and explores
              emerging opportunities to transform the future of recruitment technology.
            </p>
          </div>
        </motion.div>

        {/* Category Boxes - Reduced height and font size */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => onSelectCategory(category.id)}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-left hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="mb-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <category.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-white mb-2">
                {category.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {category.description}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}