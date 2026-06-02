import Navbar from "../components/Navbar";
import HeroSection from "../components/sections/HeroSection";
import AgencySection from "../components/sections/AgencySection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import FooterSection from "../components/sections/FooterSection";
import ContactSection from "../components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      
      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            What We Do <span className="text-primary">Best</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Digital Strategy",
                features: ["Brand audit & competitive analysis", "Growth roadmap (30/60/90 day plan)", "KPI tracking setup"]
              },
              {
                icon: "📱",
                title: "Social Media Management",
                features: ["Content calendar", "Daily posting (Instagram, TikTok, Facebook)", "Community engagement"]
              },
              {
                icon: "🤝",
                title: "Influencer Partnerships",
                features: ["Influencer sourcing & vetting", "Campaign management", "Performance reporting"]
              },
              {
                icon: "📢",
                title: "Paid Advertising",
                features: ["Meta Ads (Facebook/Instagram)", "Google Ads & TikTok Ads", "Monthly optimization reports"]
              },
              {
                icon: "🎨",
                title: "Brand Identity",
                features: ["Logo & visual identity", "Brand guidelines", "Content templates"]
              },
              {
                icon: "📈",
                title: "Analytics & Reporting",
                features: ["Monthly performance reports", "Audience insights", "ROI tracking"]
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-default"
              >
                <div className="text-4xl mb-6 bg-gray-50 w-16 h-16 flex items-center justify-center rounded-xl group-hover:bg-primary/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-primary transition-colors">{service.title}</h3>
                <ul className="text-gray-600 leading-relaxed text-lg space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Geekgang Process Section */}
      <section className="py-20 bg-gray-50/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center flex-col-reverse flex md:grid">
            <div className="w-full flex justify-center items-center relative mb-8 md:mb-0 mt-8 md:mt-0">
              {/* Decorative background blur behind the image */}
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-[60px] md:blur-[80px] transform scale-110"></div>
              <img
                src="/about.svg"
                alt="Geekgang Growth Process"
                className="w-2/3 md:w-3/4 max-w-[300px] md:max-w-[350px] h-auto relative z-10 drop-shadow-2xl hover:-translate-y-4 hover:scale-105 transition-all duration-500"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold mb-8 text-gray-900">How We <span className="text-primary">Scale</span> Brands</h2>
              <div className="space-y-8">
                {[
                  { number: 1, title: "Discovery & Audit", description: "We tear down your current strategy to find exactly where you're leaving money on the table." },
                  { number: 2, title: "Custom Blueprint", description: "No generic templates. We build a hyper-customized growth funnel specifically for your wellness niche." },
                  { number: 3, title: "Viral Execution", description: "We deploy aggressive content, influencer campaigns, and precision ads that your audience can't ignore." },
                  { number: 4, title: "Scale & Dominate", description: "Once we hit positive ROI, we pour fuel on the fire and aggressively scale your market share." }
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-5">
                    <div className="bg-primary/10 text-primary w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 font-bold text-xl border border-primary/20 shadow-sm">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <AgencySection />

      {/* Why Geekgang Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Why <span className="text-primary">Geekgang?</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", text: "Health & Fitness Specialists. Not generalists." },
              { num: "02", text: "No fluff. Just results-driven campaigns." },
              { num: "03", text: "Your brand, our obsession. 24/7 support." }
            ].map((feature, idx) => (
              <div key={idx} className="relative group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-primary/20">
                <div className="text-7xl font-black text-primary/10 mb-6 group-hover:text-primary/20 transition-colors tracking-tighter">
                  {feature.num}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 leading-snug">
                  {feature.text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TestimonialsSection />
      <ContactSection />
      
      {/* Final CTA Section */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="container mx-auto text-center relative z-10 px-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tight">
            Ready to 10x Your Brand?
          </h2>
          <p className="text-gray-900/80 font-medium text-xl md:text-2xl max-w-2xl mx-auto mb-10">
            Let's build something that your audience can't scroll past.
          </p>
          <a
            href="https://wa.me/15751234567?text=Hi%20Geekgang!%20I'm%20ready%20to%20scale%20my%20brand."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gray-900 text-primary font-bold px-10 py-5 rounded-full hover:bg-black hover:-translate-y-1 transition-all shadow-xl text-lg group"
          >
            <svg className="w-6 h-6 fill-primary group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            WhatsApp Us Now →
          </a>
        </div>
      </section>
      
      <FooterSection />
    </div>
  );
};

export default Index;