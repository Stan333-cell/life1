import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';

const packages = [
  {
    name: 'Basic',
    price: '$299',
    description: 'Perfect for regular maintenance',
    features: [
      'Exterior Hand Wash',
      'Wheel & Tire Cleaning',
      'Interior Vacuum',
      'Window Cleaning',
      'Tire Dressing'
    ],
    highlighted: false
  },
  {
    name: 'Premium',
    price: '$799',
    description: 'Most popular choice',
    features: [
      'Everything in Basic',
      'Clay Bar Treatment',
      'Single Stage Polish',
      '1-Year Ceramic Coating',
      'Interior Deep Clean',
      'Leather Conditioning',
      'Engine Bay Detail'
    ],
    highlighted: true
  },
  {
    name: 'Showroom',
    price: '$1,499',
    description: 'Ultimate protection & perfection',
    features: [
      'Everything in Premium',
      'Multi-Stage Paint Correction',
      '5-Year Ceramic Coating',
      'PPF on High-Impact Areas',
      'Headlight Restoration',
      'Trim Restoration',
      'Odor Elimination',
      'Lifetime Support'
    ],
    highlighted: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F]">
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
            Pricing & Packages
          </h2>
          <p className="text-xl text-[#E0E0E0]">
            Choose the perfect package for your vehicle
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-[#141414] rounded-lg p-8 ${
                pkg.highlighted
                  ? 'border-2 border-[#ff4d4d] shadow-[0_0_30px_rgba(255,61,61,0.3)] md:scale-105'
                  : 'border border-[#333333]'
              }`}
            >
              {pkg.highlighted && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full text-sm font-bold text-white"
                  style={{
                    background: 'linear-gradient(to bottom, #ff3e3e 0%, #b30000 100%)'
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              <h3 className="text-3xl font-bold text-white mb-2">{pkg.name}</h3>
              <p className="text-[#E0E0E0] mb-4">{pkg.description}</p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-white">{pkg.price}</span>
                <span className="text-[#E0E0E0] ml-2">starting</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="text-[#ff4d4d] flex-shrink-0 mt-1" size={20} />
                    <span className="text-[#E0E0E0]">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full">Choose {pkg.name}</Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12 text-[#E0E0E0]"
        >
          Custom packages available. Contact us for a personalized quote.
        </motion.p>
      </div>
    </section>
  );
}
