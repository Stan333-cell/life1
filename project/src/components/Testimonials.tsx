import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';

const testimonials = [
  {
    name: 'Michael Rodriguez',
    vehicle: '2023 Tesla Model S',
    rating: 5,
    text: 'Absolutely phenomenal work! My Tesla looks better than the day I bought it. The ceramic coating is incredible - water just beads right off.',
    location: 'Katy, TX'
  },
  {
    name: 'Sarah Johnson',
    vehicle: '2022 BMW M4',
    rating: 5,
    text: 'The paint correction removed years of swirls and scratches. The team was professional, detailed, and the results speak for themselves.',
    location: 'Richmond, TX'
  },
  {
    name: 'David Chen',
    vehicle: '2021 Porsche 911',
    rating: 5,
    text: 'I\'ve tried multiple detailers in the Houston area, and Life Saving Detailing is by far the best. Worth every penny for the quality of work.',
    location: 'Sugar Land, TX'
  },
  {
    name: 'Jennifer Williams',
    vehicle: '2024 Mercedes-Benz S-Class',
    rating: 5,
    text: 'The interior detailing was exceptional. They removed stains I thought were permanent and the leather conditioning is top-notch.',
    location: 'Katy, TX'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F]">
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
            What Our Clients Say
          </h2>
          <p className="text-xl text-[#E0E0E0]">
            Join hundreds of satisfied customers
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-[#0F0F0F] p-8 rounded-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-[#FFD700]" size={24} fill="#FFD700" />
                ))}
              </div>

              <p className="text-xl text-[#E0E0E0] mb-6 leading-relaxed italic">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-lg">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-[#E0E0E0]">
                    {testimonials[currentIndex].vehicle}
                  </p>
                  <p className="text-[#E0E0E0]/70 text-sm">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-[#ff4d4d] w-8' : 'bg-[#333333]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
