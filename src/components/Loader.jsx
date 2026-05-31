import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center z-50">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-blue-400">
          Akshay Malkar
        </h1>

        <p className="text-gray-400 mt-2">
          Full Stack Developer
        </p>

        <motion.div
          className="w-40 h-1 bg-slate-700 rounded-full mt-6 overflow-hidden"
        >
          <motion.div
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2 }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Loader;