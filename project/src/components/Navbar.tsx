import { Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './Button';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backdropFilter: 'blur(12px)',
        background: 'rgba(0, 0, 0, 0.7)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <span className="text-2xl font-bold tracking-wider text-[#E0E0E0]">
              LIFE SAVING DETAILING
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-[#E0E0E0] hover:text-white transition-colors">
              Services
            </a>
            <a href="#pricing" className="text-[#E0E0E0] hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#gallery" className="text-[#E0E0E0] hover:text-white transition-colors">
              Gallery
            </a>
            <div className="flex items-center space-x-4">
              <a href="tel:+13463721546" className="flex items-center space-x-2 text-[#E0E0E0] hover:text-white transition-colors">
                <Phone size={20} />
                <span className="font-semibold">+1 (346) 372-1546</span>
              </a>
              <Button size="small">Book Now</Button>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <a href="tel:+13463721546">
              <Phone size={24} className="text-[#E0E0E0]" />
            </a>
            <Button size="small">Book</Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
