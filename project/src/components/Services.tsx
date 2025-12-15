import { motion } from 'framer-motion';
import { Sparkles, Shield, Armchair, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: Sparkles,
    title: 'Paint Correction',
    description: 'Multi-stage polishing to remove swirls, scratches, and imperfections. Restore your paint to showroom condition.',
    features: ['Swirl Removal', 'Scratch Repair', 'Paint Enhancement', 'High Gloss Finish']
  },
  {
    icon: Shield,
    title: 'Ceramic Coating',
    description: 'Industry-leading protection that bonds to your paint. Hydrophobic, UV resistant, and lasts for years.',
    features: ['9H Hardness', 'Hydrophobic', 'UV Protection', '5+ Year Warranty']
  },
  {
    icon: Armchair,
    title: 'Interior Detail',
    description: 'Deep cleaning and conditioning of every surface. Steam cleaning, leather treatment, and odor elimination.',
    features: ['Steam Cleaning', 'Leather Conditioning', 'Stain Removal', 'Odor Elimination']
  }
];

const steps = [
  {
    step: 1,
    title: 'Consultation & Inspection',
    description: 'We assess your vehicle\'s condition and discuss your goals and budget.'
  },
  {
    step: 2,
    title: 'Deep Cleaning & Decontamination',
    description: 'Complete wash, clay bar treatment, and iron removal to prepare the surface.'
  },
  {
    step: 3,
    title: 'Paint Correction',
    description: 'Multi-stage polishing to eliminate defects and create a flawless finish.'
  },
  {
    step: 4,
    title: 'Protection Application',
    description: 'Ceramic coating applied in layers for maximum durability and shine.'
  },
  {
    step: 5,
    title: 'Final Inspection & Delivery',
    description: 'Quality check under LED lighting before handing back your transformed vehicle.'
  }
];

export default function Services() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-wide mb-4"
            style={{
              background: 'linear-gradient(to right, #ff4d4d, #a60000)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 10px rgba(255, 50, 50, 0.7))'
            }}
          >
            Our Services
          </h2>
          <p className="text-xl text-[#E0E0E0]">
            Professional automotive detailing services tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#141414] border border-[#333333] rounded-lg p-8 hover:border-[#ff4d4d] transition-all duration-300"
            >
              <service.icon className="text-[#ff4d4d] mb-4" size={48} />
              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-[#E0E0E0] mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-[#E0E0E0]">
                    <span className="w-2 h-2 bg-[#ff4d4d] rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-[#141414] border border-[#333333] rounded-lg p-6 text-left hover:border-[#ff4d4d] transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">How It Works</h3>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="text-[#ff4d4d]" size={32} />
              </motion.div>
            </div>
          </button>

          <motion.div
            initial={false}
            animate={{ height: isOpen ? 'auto' : 0 }}
            className="overflow-hidden"
          >
            <div className="bg-[#141414] border-x border-b border-[#333333] rounded-b-lg p-6 space-y-6">
              {steps.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white"
                    style={{
                      background: 'linear-gradient(to bottom, #ff3e3e 0%, #b30000 100%)'
                    }}
                  >
                    {step.step}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-[#E0E0E0]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
