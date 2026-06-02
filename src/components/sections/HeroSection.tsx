import { Link } from "react-scroll";

const HeroSection = () => {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left animate-fadeIn">
            <h1 className="text-5xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight">
              We make brands go <span className="text-primary block md:inline">viral</span>
            </h1>
            <p className="text-gray-600 mb-6 md:mb-8 text-base md:text-lg px-4 md:px-0">
              We deploy hyper-targeted growth strategies for health, fitness, and wellness brands. No guesswork. Just raw digital execution.
            </p>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              className="inline-block bg-primary text-white px-8 py-3 md:py-4 rounded-full hover:bg-primary/90 transition-colors cursor-pointer w-full md:w-auto text-lg font-semibold"
            >
              Get Started
            </Link>
          </div>
          <div className="animate-fadeIn">
            <img
              src="https://illustrations.popsy.co/white/product-launch.svg"
              alt="Hero Illustration"
              className="w-full h-auto max-w-lg mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;