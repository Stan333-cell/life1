import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

export default function Button({ children, onClick, className = '', size = 'medium' }: ButtonProps) {
  const sizeClasses = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`rounded-md font-bold text-white transition-all ${sizeClasses[size]} ${className}`}
      style={{
        background: 'linear-gradient(to bottom, #ff3e3e 0%, #b30000 100%)',
        boxShadow: '0px 4px 15px rgba(255, 0, 0, 0.4)'
      }}
    >
      {children}
    </motion.button>
  );
}
