import './Button.css';
import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', icon, onClick, className = '' }) {
  return (
    <motion.button 
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
      {icon && <span className="btn-icon">{icon}</span>}
    </motion.button>
  );
}
