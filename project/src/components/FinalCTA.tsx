import { motion } from 'framer-motion';
import Button from './Button';

export default function FinalCTA() {
  return (
    <section
      className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(179, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.9) 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-5xl sm:text-6xl font-bold tracking-wide mb-6"
            style={{
              background: 'linear-gradient(to right, #ff4d4d, #a60000)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 10px rgba(255, 50, 50, 0.7))'
            }}
          >
            Ready to Transform Your Vehicle?
          </h2>

          <p className="text-2xl text-[#E0E0E0] mb-12 leading-relaxed">
            Experience the difference of professional automotive detailing. Your car deserves the best.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="large" className="text-xl">
              Get Your Free Quote
            </Button>
            <a
              href="tel:+13463721546"
              className="text-xl text-[#E0E0E0] hover:text-white transition-colors font-semibold"
            >
              or call +1 (346) 372-1546
            </a>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-[#E0E0E0]"
          >
            Serving Katy & Surrounding Areas
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
