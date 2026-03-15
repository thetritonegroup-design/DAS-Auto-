import React from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  ShieldCheck, 
  Activity, 
  Clock, 
  Settings, 
  Award, 
  ChevronRight, 
  Phone, 
  MapPin, 
  Star,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 selection:bg-red-600/30 selection:text-white font-sans overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 flex items-center justify-center rounded-sm">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-widest text-white">DAS AUTO</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#expertise" className="hover:text-white transition-colors">Expertise</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <button className="bg-white text-black px-5 py-2.5 text-sm font-semibold rounded-md hover:bg-gray-200 transition-colors flex items-center gap-2">
            Book Service
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-transparent z-10 w-full lg:w-3/4" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop" 
            alt="Premium Red Automotive Vehicle" 
            className="absolute right-0 top-0 w-full lg:w-2/3 h-full object-cover object-center opacity-40 lg:opacity-60"
            referrerPolicy="no-referrer"
          />
          {/* Subtle red glow */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] z-10 pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-gray-300 uppercase">Accepting New Bookings</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="text-5xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6"
            >
              Trusted local mechanics.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Premium vehicle care.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="text-lg text-gray-400 mb-10 leading-relaxed max-w-xl"
            >
              DAS AUTO delivers premium vehicle servicing, advanced diagnostics, and expert repairs. Experience workshop excellence built on trust, transparency, and technical mastery.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                Book a Service
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/5 text-white px-8 py-4 rounded-md font-semibold transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                Call 0800 DAS AUTO
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Proposition / Baseten-style Dotted Grid */}
      <section id="expertise" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">The standard in automotive care.</h2>
            <p className="text-gray-400 text-lg">We combine dealership-level diagnostic technology with the honest, hands-on approach of an independent specialist.</p>
          </div>

          {/* Dotted Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 border-dashed">
            {[
              { icon: Activity, title: "Advanced Diagnostics", desc: "State-of-the-art scanning tools to pinpoint complex engine and electrical faults accurately." },
              { icon: ShieldCheck, title: "Transparent Pricing", desc: "No hidden costs. We provide detailed quotes and seek your approval before any work begins." },
              { icon: Wrench, title: "Master Technicians", desc: "Our team consists of highly qualified mechanics with decades of combined industry experience." },
              { icon: Clock, title: "Fast Turnaround", desc: "Efficient workflows ensure your vehicle is back on the road safely and as quickly as possible." },
              { icon: Settings, title: "Premium Parts", desc: "We use only OEM or high-quality aftermarket parts to ensure longevity and performance." },
              { icon: Award, title: "Guaranteed Work", desc: "Every service and repair comes with our comprehensive workmanship guarantee for peace of mind." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 border-b border-r border-white/10 border-dashed hover:bg-white/[0.02] transition-colors group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 border border-white/10 group-hover:border-red-500/30 group-hover:bg-red-500/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-gray-300 group-hover:text-red-500 transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Comprehensive Capabilities</h2>
              <p className="text-gray-400 text-lg max-w-xl">From routine maintenance to complex mechanical overhauls, our workshop is equipped to handle all your vehicle's needs.</p>
            </div>
            <button className="text-white flex items-center gap-2 hover:text-red-500 transition-colors font-medium">
              View all services <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Logbook Servicing", items: ["Manufacturer specifications", "Warranty protected", "Comprehensive safety check", "Fluid & filter replacement"] },
              { title: "Brakes & Suspension", items: ["Pad & rotor replacement", "Fluid flushes", "Shock absorbers", "Wheel alignments"] },
              { title: "Engine Diagnostics", items: ["Check engine light", "Performance issues", "Emissions testing", "Sensor replacement"] },
              { title: "WOF & Inspections", items: ["Warrant of Fitness", "Pre-purchase inspections", "Safety certifications", "Fleet compliance"] }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#111] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all group relative overflow-hidden"
              >
                {/* Hover gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <h3 className="text-2xl font-bold text-white mb-6 relative z-10">{service.title}</h3>
                <ul className="space-y-3 relative z-10">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-400">
                      <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Testimonials (Unified UI style cards) */}
      <section id="reviews" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Trusted by local drivers.</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Our reputation is built on honest communication and reliable workmanship. Here's what our customers say.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Marcus T.", rating: 5, text: "Finally, a mechanic that doesn't talk down to you. They explained exactly what was wrong with my transmission, showed me the worn parts, and fixed it for the quoted price. Highly recommended." },
              { name: "Sarah L.", rating: 5, text: "Booked in for a standard service and WOF. The team was incredibly professional, the workshop was spotless, and my car was ready exactly when they said it would be. This is my new go-to." },
              { name: "David H.", rating: 5, text: "Had a persistent engine warning light that two other shops couldn't figure out. DAS AUTO diagnosed a faulty sensor within an hour. Real experts who actually know modern engines." }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:-translate-y-1 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-red-600 text-red-600" />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-500">{review.rating}.0</span>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 text-sm">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white font-bold text-sm border border-white/10">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{review.name}</p>
                    <p className="text-gray-500 text-xs">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-gradient-radial-subtle" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-red-600/20">
            <Wrench className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to get back on the road?</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Book your service today and experience the difference of a truly professional automotive workshop.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-md font-semibold transition-all flex items-center justify-center gap-2">
              Book Appointment
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-md font-semibold transition-all flex items-center justify-center gap-2">
              Request a Quote
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#020202] border-t border-white/10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-red-600 flex items-center justify-center rounded-sm">
                  <Wrench className="w-3 h-3 text-white" />
                </div>
                <span className="text-lg font-bold tracking-widest text-white">DAS AUTO</span>
              </div>
              <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                Premium automotive servicing, diagnostics, and repairs. We combine technical excellence with honest, transparent customer service.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                  <Phone className="w-4 h-4" /> 0800 DAS AUTO
                </li>
                <li className="flex items-start gap-2 hover:text-white transition-colors cursor-pointer">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" /> 
                  123 Workshop Drive,<br />Industrial Estate, 1010
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Hours</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="text-white">7:30am - 5:30pm</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white">8:00am - 12:00pm</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-600">Closed</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600">
            <p>&copy; {new Date().getFullYear()} DAS AUTO. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
