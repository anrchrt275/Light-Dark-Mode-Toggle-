import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Match system preference or stored theme on initial load
    const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && isSystemDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Prevent hydration mismatch or flash of incorrect theme
  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-700 ease-in-out font-sans overflow-hidden">
      
      {/* Decorative Blurs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[100px] opacity-40 dark:opacity-0 transition-opacity duration-700 pointer-events-none -translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900 rounded-full blur-[100px] opacity-0 dark:opacity-20 transition-opacity duration-700 pointer-events-none translate-x-1/4 translate-y-1/4" />

      <main className="relative z-10 flex flex-col items-center gap-14 p-8 max-w-md text-center">
        
        {/* Header Text */}
        <div className="space-y-6 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-semibold tracking-widest text-slate-400 dark:text-slate-600 uppercase mb-2 block transition-colors duration-700">
              UI / UX Feature
            </span>
          </motion.div>
          <motion.h1 
            className="text-5xl font-bold text-slate-900 dark:text-white leading-tight transition-colors duration-700"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Dynamic Theme
          </motion.h1>
          <motion.p 
            className="text-lg text-slate-500 dark:text-slate-400 max-w-xs transition-colors duration-700 mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Experience a smooth, elegant transition between visual modes with this crafted animated toggle.
          </motion.p>
        </div>

        {/* Toggle Switch */}
        <motion.button
          onClick={toggleTheme}
          className="relative flex items-center w-48 h-24 bg-white dark:bg-slate-900 rounded-full p-2 shadow-[0_0_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,0,0,0.4)] border-4 border-slate-200 dark:border-slate-800 transition-colors duration-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-300 dark:focus-visible:ring-slate-700 cursor-pointer"
          aria-label="Toggle Dark Mode"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
            delay: 0.3
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Background Icons - Fixed positions */}
          <div className="absolute inset-x-0 px-6 flex justify-between justify-items-center w-full pointer-events-none">
            <Sun size={32} strokeWidth={2} className="text-slate-200 dark:text-slate-700 transition-colors duration-500" />
            <Moon size={32} strokeWidth={2} className="text-slate-200 dark:text-slate-700 transition-colors duration-500" />
          </div>

          {/* Sliding Knob */}
          <motion.div
            className="w-[72px] h-[72px] bg-amber-400 dark:bg-slate-800 rounded-full shadow-lg border border-amber-300/50 dark:border-slate-700 flex items-center justify-center z-10"
            layout
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
            }}
            initial={false}
            animate={{
              x: isDark ? 96 : 0, // Button: 192 (w-48), Border: 8, Padding: 16 -> Inner track: 168. Knob: 72. 168 - 72 = 96px
            }}
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 360 : 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              {isDark ? (
                <Moon size={28} className="text-slate-300" strokeWidth={2.5} />
              ) : (
                <Sun size={28} className="text-white" strokeWidth={2.5} />
              )}
            </motion.div>
          </motion.div>
        </motion.button>
        
        {/* Status indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 rounded-full text-sm font-medium uppercase tracking-[0.2em] shadow-xl border border-slate-700 dark:border-slate-200 transition-colors duration-700 mt-2"
        >
          {isDark ? 'Dark Mode Active' : 'Light Mode Active'}
        </motion.div>
      </main>
    </div>
  );
}
