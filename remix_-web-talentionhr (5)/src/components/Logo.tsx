import { motion } from 'motion/react';

export default function Logo({ className = "", size = 32 }: { className?: string, size?: number }) {
  return (
    <motion.div 
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }} 
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Modern geometric 't' approach */}
        <rect x="38" y="10" width="22" height="70" rx="11" fill="#0F172A" />
        <rect x="15" y="32" width="65" height="18" rx="9" fill="#38B6FF" />
        <circle cx="49" cy="85" r="10" fill="#38B6FF" opacity="0.4" />
      </svg>
    </motion.div>
  );
}
