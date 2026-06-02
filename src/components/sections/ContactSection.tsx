import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = formData;
    
    // Format the WhatsApp message
    const text = `Hi Geekgang Global! 👋\n\n*Name:* ${name}\n*Email:* ${email}\n\n*My Brand's Goal:* ${message}`;
    const encodedText = encodeURIComponent(text);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/15751234567?text=${encodedText}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Let's Grow Your Brand</h2>
            <p className="text-gray-600 mb-6 text-lg">
              Ready to dominate the wellness space? Send us a quick message below and you'll be connected directly to our team via WhatsApp. No waiting days for an email reply.
            </p>
            <div className="space-y-3 mb-8 text-gray-700 font-medium">
              <p className="flex items-center gap-3"><span className="text-xl">📍</span> 2100 S Triviz Dr, Las Cruces, NM 88001</p>
              <p className="flex items-center gap-3"><span className="text-xl">📧</span> geekganggloballlc@gmail.com</p>
              <p className="flex items-center gap-3"><span className="text-xl">💬</span> +1 (575) 123-4567</p>
            </div>
            <form onSubmit={handleWhatsAppSubmit} className="space-y-5 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@yourbrand.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tell us about your brand</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="We are a fitness apparel brand looking to scale our paid ads..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#25D366] text-white font-bold px-6 py-4 rounded-xl hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-3 text-lg"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                Chat on WhatsApp
              </button>
            </form>
          </div>
          <div className="animate-fadeIn hidden md:flex justify-center">
            <img
              src="https://illustrations.popsy.co/amber/customer-support.svg"
              alt="Geekgang Contact Support"
              className="w-full max-w-md h-auto hover:-translate-y-2 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;