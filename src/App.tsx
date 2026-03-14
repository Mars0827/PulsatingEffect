import { motion } from 'motion/react';
import { Download, LayoutGrid } from 'lucide-react';
import { BreathingDots } from './components/BreathingDots';

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden font-sans selection:bg-indigo-100">
      <BreathingDots />

      {/* Navigation / Logo */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-12 flex items-center gap-2"
      >
        <div className="flex items-center gap-1.5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 22H22L12 2Z" fill="url(#gradient)" />
            <defs>
              <linearGradient id="gradient" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4285F4" />
                <stop offset="1" stopColor="#34A853" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-xl font-semibold text-gray-900 tracking-tight">
            Google <span className="font-normal text-gray-500">Antigravity</span>
          </span>
        </div>
      </motion.div>

      {/* Hero Section */}
      <main className="max-w-4xl px-6 text-center z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-medium text-gray-900 tracking-tight leading-[1.1] mb-12"
        >
          Experience liftoff with the next-generation IDE
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group flex items-center gap-2.5 bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-95">
            <Download className="w-5 h-5" />
            Download for Windows
          </button>
          
          <button className="flex items-center gap-2.5 bg-white/50 backdrop-blur-md border border-gray-200 text-gray-700 px-8 py-4 rounded-full font-medium hover:bg-white/80 transition-all shadow-sm hover:shadow-md active:scale-95">
            <LayoutGrid className="w-5 h-5 text-gray-400" />
            Explore use cases
          </button>
        </motion.div>
      </main>

      {/* Footer / Bottom Gradient Hint */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent pointer-events-none" />
    </div>
  );
}
