export default function KesarionKreationsWebsite() {
  const services = [
    'Modular Kitchens',
    'Wardrobes',
    'TV Units',
    'False Ceiling',
    'Living Room Interiors',
    'Bedroom Interiors',
    'Office Interiors',
    'Custom Furniture',
  ];

  const portfolio = [
    'Modular Kitchens',
    'Bedrooms',
    'Living Spaces',
    'Commercial Interiors',
    'TV Units',
    'Custom Furniture',
  ];

  const testimonials = [
    'Excellent finishing and highly professional execution.',
    'Beautiful design, quality materials, and timely completion.',
    'Kesarion Kreations transformed our home exactly as we imagined.',
    'Affordable pricing with premium quality work.',
  ];

  const faqs = [
    {
      q: 'How long does a project take?',
      a: 'Project timelines depend on size and scope, typically 3–8 weeks.',
    },
    {
      q: 'Do you provide customized designs?',
      a: 'Yes, every design is tailored to client needs.',
    },
    {
      q: 'Do you offer 3D designs before execution?',
      a: 'Yes, we provide 3D visualization for clarity.',
    },
    {
      q: 'Do you work within budget constraints?',
      a: 'Absolutely. We design smartly within your budget.',
    },
  ];

  return (
    <div className="bg-black text-white font-sans scroll-smooth">
      {/* SEO */}
      <title>Kesarion Kreations | Interior Designers in Hyderabad</title>
      <meta
        name="description"
        content="Luxury Interior Designers in Hyderabad offering modular kitchens, wardrobes, false ceilings, TV units, office interiors, and custom furniture."
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-yellow-600">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-yellow-500">
            KESARION KREATIONS
          </h1>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wide">
            <a href="#home" className="hover:text-yellow-500 transition">Home</a>
            <a href="#about" className="hover:text-yellow-500 transition">About</a>
            <a href="#services" className="hover:text-yellow-500 transition">Services</a>
            <a href="#portfolio" className="hover:text-yellow-500 transition">Portfolio</a>
            <a href="#contact" className="hover:text-yellow-500 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-zinc-900 to-black px-6"
      >
        <div className="max-w-4xl text-center animate-fade-in">
          <p className="text-yellow-500 uppercase tracking-[5px] mb-4">
            Luxury Interior Design Studio
          </p>

          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Transforming Spaces Into Elegant Experiences
          </h2>

          <p className="text-lg md:text-xl text-zinc-300 mb-4">
            Smart Designs • Quality Materials • Budget Friendly • On-Time Delivery
          </p>

          <p className="text-zinc-400 max-w-3xl mx-auto leading-8 mb-10">
            At Kesarion Kreations, we craft elegant, functional, and timeless
            interior spaces tailored to your lifestyle. From concept to
            completion, we deliver premium interior solutions with quality
            workmanship and flawless execution.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300">
              Get Free Consultation
            </button>

            <button className="border border-yellow-500 text-yellow-500 px-8 py-4 rounded-full font-semibold hover:bg-yellow-500 hover:text-black transition duration-300">
              View Our Projects
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
              alt="Luxury Interior"
              className="rounded-3xl shadow-2xl border border-yellow-600"
            />
          </div>

          <div>
            <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
              About Us
            </p>

            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Crafting Interiors That Reflect Your Lifestyle
            </h3>

            <p className="text-zinc-300 leading-8 mb-6">
              Kesarion Kreations is a premium interior design and execution
              company dedicated to transforming spaces into sophisticated living
              experiences.
            </p>

            <p className="text-zinc-400 leading-8 mb-8">
              We specialize in creating modern, stylish, and practical interiors
              that perfectly match our clients’ vision, lifestyle, and budget.
              With a commitment to superior craftsmanship, premium materials,
              innovative designs, and timely delivery, we ensure every project
              reflects elegance, comfort, and functionality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-zinc-200">
              <div>✔ Tailored Design Solutions</div>
              <div>✔ Premium Quality Materials</div>
              <div>✔ Transparent Pricing</div>
              <div>✔ On-Time Project Delivery</div>
              <div>✔ Professional Execution</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
            Our Services
          </p>

          <h3 className="text-5xl font-bold mb-14">
            Premium Interior Solutions
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-yellow-500 hover:-translate-y-2 transition duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 text-2xl mb-6 mx-auto">
                  ✨
                </div>
                <h4 className="text-xl font-semibold mb-3">{service}</h4>
                <p className="text-zinc-400 text-sm leading-7">
                  Elegant and functional interior solutions crafted with premium
                  quality and modern aesthetics.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
            Portfolio
          </p>

          <h3 className="text-5xl font-bold mb-6">Our Signature Projects</h3>

          <p className="text-zinc-400 max-w-2xl mx-auto mb-14">
            Explore our carefully crafted interiors designed to inspire.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolio.map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl group border border-zinc-800"
              >
                <img
                  src={`https://source.unsplash.com/600x500/?interior,${item}`}
                  alt={item}
                  className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-black/60 flex items-end p-6">
                  <div>
                    <h4 className="text-2xl font-semibold text-white mb-2">
                      {item}
                    </h4>
                    <p className="text-zinc-300 text-sm">
                      Premium craftsmanship with modern luxury aesthetics.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-12 bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            View Full Gallery
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
              Why Choose Us
            </p>
            <h3 className="text-5xl font-bold">Why Clients Trust Us</h3>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              'Premium Quality Materials',
              'Smart & Functional Designs',
              'Budget Friendly Solutions',
              'On-Time Delivery',
            ].map((item, index) => (
              <div
                key={index}
                className="bg-zinc-900 p-8 rounded-3xl text-center border border-zinc-800"
              >
                <div className="text-4xl mb-4 text-yellow-500">★</div>
                <h4 className="text-xl font-semibold mb-3">{item}</h4>
                <p className="text-zinc-400 text-sm leading-7">
                  Exceptional quality and flawless execution tailored to your
                  lifestyle.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
            Our Process
          </p>

          <h3 className="text-5xl font-bold mb-16">
            Simple. Transparent. Professional.
          </h3>

          <div className="grid md:grid-cols-5 gap-8">
            {[
              'Consultation',
              'Design Planning',
              'Material Selection',
              'Execution',
              'Final Delivery',
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="w-20 h-20 mx-auto rounded-full bg-yellow-500 text-black flex items-center justify-center text-2xl font-bold mb-6">
                  0{index + 1}
                </div>
                <h4 className="text-xl font-semibold mb-3">{step}</h4>
                <p className="text-zinc-400 text-sm">
                  Professional approach with transparency and timely execution.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
            Testimonials
          </p>

          <h3 className="text-5xl font-bold mb-14">What Our Clients Say</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800"
              >
                <p className="text-zinc-300 text-lg leading-8">“{item}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
              FAQ
            </p>
            <h3 className="text-5xl font-bold">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-black border border-zinc-800 rounded-2xl p-6"
              >
                <h4 className="text-xl font-semibold mb-3 text-yellow-500">
                  {faq.q}
                </h4>
                <p className="text-zinc-400 leading-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Estimator */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-3xl p-10 border border-yellow-500">
          <div className="text-center mb-10">
            <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
              Free Cost Estimator
            </p>
            <h3 className="text-5xl font-bold mb-4">
              Estimate Your Interior Cost
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <select className="bg-black border border-zinc-700 p-4 rounded-xl text-white">
              <option>Project Type</option>
            </select>

            <select className="bg-black border border-zinc-700 p-4 rounded-xl text-white">
              <option>Space Size</option>
            </select>

            <select className="bg-black border border-zinc-700 p-4 rounded-xl text-white">
              <option>Design Style</option>
            </select>

            <select className="bg-black border border-zinc-700 p-4 rounded-xl text-white">
              <option>Budget Range</option>
            </select>
          </div>

          <div className="text-center mt-8">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Get Instant Estimate
            </button>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
              Book Free Consultation
            </p>

            <h3 className="text-5xl font-bold mb-6">
              Let’s Design Your Dream Space
            </h3>

            <p className="text-zinc-400 leading-8">
              Book your free consultation with our experts today.
            </p>
          </div>

          <form className="bg-black p-8 rounded-3xl border border-zinc-800 space-y-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
            />

            <input
              type="text"
              placeholder="Project Type"
              className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
            />

            <input
              type="text"
              placeholder="Budget Range"
              className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
            />

            <input
              type="date"
              className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
            />

            <textarea
              rows="4"
              placeholder="Message"
              className="w-full bg-zinc-900 border border-zinc-700 p-4 rounded-xl"
            ></textarea>

            <button className="w-full bg-yellow-500 text-black py-4 rounded-xl font-semibold hover:scale-[1.02] transition">
              Book Consultation
            </button>

            <p className="text-green-400 text-sm text-center">
              Thank you for contacting Kesarion Kreations. Our team will
              connect with you shortly.
            </p>
          </form>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-24 px-6 bg-black text-center">
        <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
          Instagram
        </p>

        <h3 className="text-5xl font-bold mb-6">
          Follow Our Latest Designs
        </h3>

        <p className="text-zinc-400 mb-10">
          Follow Kesarion Kreations for design inspiration and project updates.
        </p>

        <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
          Follow @kesarion_kreations
        </button>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] mb-3">
            Contact Us
          </p>

          <h3 className="text-5xl font-bold mb-6">
            Start Your Interior Journey Today
          </h3>

          <div className="space-y-4 text-zinc-300 text-lg">
            <p>📞 +91 XXXXX XXXXX</p>
            <p>✉ info@kesarionkreations.com</p>
            <p>📍 Hyderabad, Telangana</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-5 mt-10">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold">
              Call Now
            </button>

            <button className="border border-yellow-500 text-yellow-500 px-8 py-4 rounded-full font-semibold hover:bg-yellow-500 hover:text-black transition">
              Chat on WhatsApp
            </button>

            <button className="border border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition">
              Get Directions
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-center">
          <div>
            <h4 className="text-3xl font-bold text-yellow-500 mb-4">
              KESARION KREATIONS
            </h4>
            <p className="text-zinc-400 leading-7">
              Transforming Spaces Into Elegant Experiences.
            </p>
          </div>

          <div>
            <h5 className="text-xl font-semibold mb-4">Quick Links</h5>
            <div className="space-y-2 text-zinc-400">
              <p>Home</p>
              <p>About</p>
              <p>Services</p>
              <p>Portfolio</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h5 className="text-xl font-semibold mb-4">Social Links</h5>
            <div className="space-y-2 text-zinc-400">
              <p>Instagram</p>
              <p>WhatsApp</p>
              <p>Email</p>
            </div>
          </div>
        </div>

        <div className="text-center text-zinc-500 mt-10 text-sm">
          © 2026 Kesarion Kreations. All Rights Reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 transition z-50"
      >
        💬
      </a>
    </div>
  );
}
