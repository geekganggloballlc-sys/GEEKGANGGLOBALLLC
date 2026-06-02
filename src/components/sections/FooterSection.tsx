import { Facebook, Twitter, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-scroll";

const FooterSection = () => {
  return (
    <footer className="bg-secondary pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <Link to="home" smooth={true} duration={500} className="flex items-center mb-6 cursor-pointer">
              <img src="/logo.svg" alt="Geekgang Global Logo" className="h-12 w-auto" />
            </Link>
            <p className="text-gray-500 mb-6 max-w-xs leading-relaxed">
              Scaling health, fitness, and wellness brands through viral growth strategies and relentless execution.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors transform hover:scale-110">
                <Facebook size={22} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors transform hover:scale-110">
                <Twitter size={22} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors transform hover:scale-110">
                <Linkedin size={22} />
              </a>
            </div>
          </div>

          {/* Contact & Address Column */}
          <div className="lg:col-span-2">
            <h3 className="font-bold mb-6 text-gray-900 text-lg">Headquarters</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                <p className="text-gray-500 leading-relaxed max-w-xs">
                  Geekgang Global LLC<br />
                  2100 S Triviz Dr<br />
                  Las Cruces, NM 88001, USA
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-primary flex-shrink-0" size={20} />
                <a href="tel:+15751234567" className="text-gray-500 hover:text-primary transition-colors">
                  +1 (575) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-primary flex-shrink-0" size={20} />
                <a href="mailto:geekganggloballlc@gmail.com" className="text-gray-500 hover:text-primary transition-colors">
                  geekganggloballlc@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-bold mb-6 text-gray-900 text-lg">Our Expertise</h3>
            <ul className="space-y-4">
              <li><Link to="services" smooth={true} duration={500} className="text-gray-500 hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Digital Marketing</Link></li>
              <li><Link to="services" smooth={true} duration={500} className="text-gray-500 hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Brand Growth</Link></li>
              <li><Link to="services" smooth={true} duration={500} className="text-gray-500 hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Influencer Campaigns</Link></li>
              <li><Link to="services" smooth={true} duration={500} className="text-gray-500 hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Social Media Scaling</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Geekgang Global LLC. All rights reserved. | Registered in New Mexico, USA</p>
          <p className="mt-2 md:mt-0">Built for viral growth.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;