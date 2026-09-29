import { motion } from "framer-motion";
import { Terminal, Cpu } from "lucide-react";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-[#050811] flex flex-col items-center justify-center z-50 px-4">
      <motion.div
        className="flex flex-col items-center text-center max-w-sm w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 shadow-2xl shadow-cyan-500/30">
            <Terminal className="w-8 h-8" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#050811] flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          </div>
        </div>

        <h1 className="text-2xl font-bold font-heading text-white tracking-tight">
          Akshay Malkar<span className="text-cyan-400">.dev</span>
        </h1>

        <p className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-widest">
          Initializing Systems & Infrastructure
        </p>

        {/* Animated Progress Bar */}
        <div className="w-48 h-1.5 bg-slate-900 rounded-full mt-6 overflow-hidden border border-slate-800">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
        </div>

        <span className="text-[10px] font-mono text-cyan-400/80 mt-3 animate-pulse">
          LOADING SYSTEM MODULES...
        </span>
      </motion.div>
    </div>
  );
};

export default Loader;