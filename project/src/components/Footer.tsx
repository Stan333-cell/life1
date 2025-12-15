import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#000000] border-t border-[#333333] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-wider">
              LIFE SAVING<br />DETAILING
            </h3>
            <p className="text-[#E0E0E0] mb-4">
              Premium automotive detailing services in Katy, TX
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors">
                  Paint Correction
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors">
                  Ceramic Coating
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors">
                  Interior Detail
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors">
                  Tint & PPF
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Service Areas</h4>
            <ul className="space-y-2 text-[#E0E0E0]">
              <li>Katy, TX</li>
              <li>Richmond, TX</li>
              <li>Sugar Land, TX</li>
              <li>Fulshear, TX</li>
              <li>& Surrounding Areas</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="text-[#ff4d4d] flex-shrink-0 mt-1" size={20} />
                <a
                  href="tel:+13463721546"
                  className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors"
                >
                  +1 (346) 372-1546
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="text-[#ff4d4d] flex-shrink-0 mt-1" size={20} />
                <a
                  href="mailto:info@lifesavingdetailing.com"
                  className="text-[#E0E0E0] hover:text-[#ff4d4d] transition-colors"
                >
                  info@lifesavingdetailing.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="text-[#ff4d4d] flex-shrink-0 mt-1" size={20} />
                <span className="text-[#E0E0E0]">
                  Katy & Surrounding Area
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#333333] pt-8 text-center">
          <p className="text-[#E0E0E0]">
            &copy; {currentYear} Life Saving Detailing. All rights reserved.
          </p>
          <p className="text-[#E0E0E0]/70 text-sm mt-2">
            Ceramic Coating | Polishing | Exterior & Interior Detail | Tint | PPF
          </p>
        </div>
      </div>
    </footer>
  );
}
