import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'How long does a ceramic coating last?',
    answer: 'Our professional ceramic coatings last between 2-5 years depending on the package you choose and how well you maintain your vehicle. The Showroom package includes a 5-year warranty with proper maintenance.'
  },
  {
    question: 'Do you come to my house?',
    answer: 'Yes! We offer mobile detailing services throughout Katy and the surrounding areas. We bring our professional equipment to your location for your convenience.'
  },
  {
    question: 'What is paint correction?',
    answer: 'Paint correction is a multi-stage process that removes imperfections from your vehicle\'s paint like swirl marks, scratches, water spots, and oxidation. We use specialized polishing compounds and techniques to restore your paint to a flawless, mirror-like finish.'
  },
  {
    question: 'How long does the detailing process take?',
    answer: 'It depends on the package. Basic details take 2-3 hours, Premium packages take 6-8 hours, and our Showroom package can take 2-3 days for full paint correction and ceramic coating application.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, debit cards, cash, and digital payment methods like Venmo and Zelle.'
  },
  {
    question: 'Is ceramic coating worth it?',
    answer: 'Absolutely! Ceramic coating provides superior protection against UV rays, chemicals, bird droppings, and environmental contaminants. It makes your car easier to clean and maintains that showroom shine for years.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F]">
      <div className="max-w-4xl mx-auto">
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
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-[#E0E0E0]">
            Everything you need to know
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full bg-[#141414] border border-[#333333] rounded-lg p-6 text-left hover:border-[#ff4d4d] transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white pr-4">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="text-[#ff4d4d]" size={24} />
                  </motion.div>
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{ height: openIndex === index ? 'auto' : 0 }}
                className="overflow-hidden"
              >
                <div className="bg-[#141414] border-x border-b border-[#333333] rounded-b-lg p-6 -mt-1">
                  <p className="text-[#E0E0E0] leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
