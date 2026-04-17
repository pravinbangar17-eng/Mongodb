import { motion } from "framer-motion";

export default function Sidebar({ eta }) {
  return (
    <motion.div
      initial={{ x: -200 }}
      animate={{ x: 0 }}
      className="w-80 h-screen bg-gray-900 text-white p-5 fixed"
    >
      <h2 className="text-2xl font-bold mb-4">🚑 Ambulance Panel</h2>

      <div className="bg-gray-800 p-4 rounded-xl mb-4">
        <p>Status: <span className="text-green-400">Active</span></p>
        <p>ETA: {eta} mins</p>
      </div>

      <button className="bg-red-500 w-full py-2 rounded-xl">
        Emergency Mode
      </button>
    </motion.div>
  );
}