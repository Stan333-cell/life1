import { motion } from 'framer-motion';
import { Award, Star, Shield } from 'lucide-react';
import Button from './Button';

export default function Hero() {
  return (
    <section
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'radial-gradient(circle at center, #2b2b2b 0%, #000000 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-wide mb-6"
              style={{
                background: 'linear-gradient(to right, #ff4d4d, #a60000)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 10px rgba(255, 50, 50, 0.7))'
              }}
            >
              Showroom Shine, Protected for Life.
            </h1>

            <p className="text-xl sm:text-2xl text-[#E0E0E0] mb-8 leading-relaxed">
              Premium paint correction and ceramic coating in Katy & Surrounding Areas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="large">Get a Quote</Button>
              <Button size="large" className="opacity-90">
                +1 (346) 372-1546
              </Button>
            </div>

            <div className="flex flex-wrap gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center space-x-2"
              >
                <Shield className="text-[#ff4d4d]" size={32} />
                <div>
                  <p className="text-[#E0E0E0] font-semibold">Ceramic Pro</p>
                  <p className="text-sm text-[#E0E0E0]/70">Certified</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-2"
              >
                <Star className="text-[#FFD700]" size={32} fill="#FFD700" />
                <div>
                  <p className="text-[#E0E0E0] font-semibold">5 Star Rated</p>
                  <p className="text-sm text-[#E0E0E0]/70">100+ Reviews</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center space-x-2"
              >
                <Award className="text-[#ff4d4d]" size={32} />
                <div>
                  <p className="text-[#E0E0E0] font-semibold">Premium</p>
                  <p className="text-sm text-[#E0E0E0]/70">Quality</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury car detailing"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 61, 61, 0.1) 0%, rgba(0, 0, 0, 0.3) 100%)'
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
