import { Link } from "react-scroll";

const AgencySection = () => {
  return (
    <section id="about" className="py-24 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Side: Large Bold Text */}
          <div className="animate-fadeIn">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              We're Not Just Another <span className="text-primary block mt-2">Marketing Agency.</span>
            </h2>
          </div>

          {/* Right Side: Paragraph and Button */}
          <div className="animate-fadeIn md:border-l md:border-gray-200 md:pl-12">
            <p className="text-gray-600 mb-8 text-lg md:text-xl leading-relaxed">
              Geekgang Global LLC is built for the health, fitness & wellness world. Founded by Ashok Kumar in Las Cruces, New Mexico, we understand what moves wellness audiences — and we make it happen.
            </p>
            <Link
              to="about"
              smooth={true}
              duration={500}
              className="inline-flex items-center text-primary font-bold text-lg hover:text-gray-900 transition-colors group cursor-pointer"
            >
              Read Our Story 
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencySection;