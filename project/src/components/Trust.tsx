import { motion } from 'framer-motion';
import { ShieldCheck, Award, Clock, ThumbsUp } from 'lucide-react';

const guarantees = [
  {
    icon: ShieldCheck,
    title: '100% Satisfaction',
    description: 'If it doesn\'t shine, you don\'t pay'
  },
  {
    icon: Award,
    title: 'Certified Professionals',
    description: 'Trained and certified detailers'
  },
  {
    icon: Clock,
    title: 'Lifetime Support',
    description: 'We stand behind our work'
  },
  {
    icon: ThumbsUp,
    title: 'Premium Products',
    description: 'Only the best for your vehicle'
  }
];

export default function Trust() {
  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'radial-gradient(circle at center, #2b2b2b 0%, #000000 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <ShieldCheck
              size={80}
              className="text-[#ff4d4d]"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(255, 50, 50, 0.7))'
              }}
            />
          </motion.div>

          <h2
            className="text-4xl sm:text-5xl font-bold tracking-wide mb-6"
            style={{
              background: 'linear-gradient(to right, #ff4d4d, #a60000)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 10px rgba(255, 50, 50, 0.7))'
            }}
          >
            100% Satisfaction Guarantee
          </h2>

          <p className="text-2xl text-[#E0E0E0] max-w-3xl mx-auto leading-relaxed">
            If it doesn't shine, you don't pay. That's our promise to you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <item.icon className="text-[#ff4d4d] mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-[#E0E0E0]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
