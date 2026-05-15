/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, MapPin, Gift, Camera, Mail, Heart, ArrowRight, Menu, X } from "lucide-react";

// Countdown Helper
function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const distance = target - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasRSVPd, setHasRSVPd] = useState(false);
  const timeLeft = useCountdown("2026-09-03T00:00:00");

  const images = [
    { src: "https://picsum.photos/seed/bday1/800/1000", alt: "Birthday celebration 1", span: "row-span-2" },
    { src: "https://picsum.photos/seed/bday2/800/600", alt: "Birthday celebration 2", span: "row-span-1" },
    { src: "https://picsum.photos/seed/bday3/800/600", alt: "Birthday celebration 3", span: "row-span-1" },
    { src: "https://picsum.photos/seed/bday4/1000/800", alt: "Birthday celebration 4", span: "col-span-1 sm:col-span-2" },
  ];

  return (
    <div className="min-h-screen bg-festive text-slate-900 font-sans selection:bg-rose-200">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-md border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold font-display text-rose-600"
            >
              September 3rd
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {["About", "Photos", "Details", "RSVP"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-slate-600 hover:text-rose-600 font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-rose-100"
            >
              <div className="px-4 py-6 space-y-4">
                {["About", "Photos", "Details", "RSVP"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-xl font-medium text-slate-700"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header id="about" className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 font-bold text-sm tracking-widest uppercase mb-6">
              You're Invited
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8">
              Celebrate <span className="text-rose-500 italic">My Birthday</span> with Me!
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              I'm turning another year older and I'd love to share this special moment with all my favorite people. 
              Join me for an evening of music, laughter, and great food!
            </p>
          </motion.div>

          {/* Countdown Wrapper */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-16"
          >
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Min", value: timeLeft.minutes },
              { label: "Sec", value: timeLeft.seconds },
            ].map((unit, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl shadow-xl shadow-rose-100 border border-rose-50/50">
                <div className="text-3xl font-bold font-display text-rose-600">{unit.value}</div>
                <div className="text-xs uppercase tracking-widest font-semibold text-slate-400 mt-1">{unit.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.a
            href="#rsvp"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 bg-rose-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-rose-200 hover:bg-rose-700 transition-all group"
          >
            <span>Count Me In!</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full -z-0 pointer-events-none opacity-30">
          <div className="absolute top-20 right-[10%] w-64 h-64 bg-rose-300 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 left-[10%] w-64 h-64 bg-blue-300 rounded-full blur-[100px]" />
        </div>
      </header>

      {/* Gallery Section */}
      <section id="photos" className="py-20 px-4 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-4 mb-12">
            <Camera className="text-rose-500" size={32} />
            <h2 className="text-4xl font-display font-bold">Past Memories</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-3xl shadow-lg ${img.span}`}
              >
                <img 
                  src={img.src} 
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-medium italic">Birthday memories...</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section id="details" className="py-24 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-display font-bold mb-8">Event Details</h2>
              <p className="text-xl text-slate-600 mb-12 leading-relaxed">
                I've picked a beautiful venue to celebrate this year. Expect good music, 
                stunning views, and enough cake to feed an army!
              </p>

              <div className="space-y-8">
                {[
                  { icon: Calendar, title: "Date", detail: "September 3rd, 2026" },
                  { icon: Clock, title: "Time", detail: "Starting at 7:00 PM" },
                  { icon: MapPin, title: "Location", detail: "The Grand Pavilion, Sector 5\nOcean Front Drive, City View" },
                  { icon: Gift, title: "Registry", detail: "Your presence is my greatest gift!" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6 group">
                    <div className="bg-rose-100 p-4 rounded-2xl text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors duration-300 shadow-md shadow-rose-100/50">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-1">{item.title}</h4>
                      <p className="text-xl font-bold whitespace-pre-line leading-tight">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square relative rounded-[40px] overflow-hidden shadow-2xl rotate-3"
          >
            <img 
              src="https://picsum.photos/seed/celebrate/1000/1000" 
              alt="Party vibe"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-rose-500/10" />
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-6 rounded-3xl shadow-xl max-w-[200px]">
              <Heart className="text-rose-500 mb-2 fill-rose-500" />
              <p className="font-bold font-display text-lg">Can't wait to see you there!</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className="py-24 px-4 bg-rose-50/50">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-16 rounded-[48px] shadow-2xl shadow-rose-200/50 border border-white text-center"
          >
            <Mail className="mx-auto text-rose-500 mb-6" size={48} />
            <h2 className="text-4xl font-display font-bold mb-4">Are You Coming?</h2>
            <p className="text-slate-600 mb-10 text-lg">
              Please let me know if you can make it by August 25th.
            </p>

            {hasRSVPd ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="py-10"
              >
                <div className="bg-green-50 text-green-700 p-6 rounded-3xl border border-green-100 mb-4 font-bold text-xl">
                  🎉 Sweet! See you on Sep 3rd!
                </div>
                <button 
                  onClick={() => setHasRSVPd(false)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-medium underline"
                >
                  Edit your response
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6 text-left" onSubmit={(e) => { e.preventDefault(); setHasRSVPd(true); }}>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-slate-400 mb-2 ml-4">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Your beautiful name..." 
                    required
                    className="w-full px-6 py-4 rounded-3xl bg-slate-50 border-transparent focus:bg-white focus:border-rose-400 focus:ring-0 transition-all outline-none text-lg font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-slate-400 mb-2 ml-4">GUESTS</label>
                  <select className="w-full px-6 py-4 rounded-3xl bg-slate-50 border-transparent focus:bg-white focus:border-rose-400 transition-all outline-none text-lg font-medium appearance-none">
                    <option>Just me</option>
                    <option>Me + 1</option>
                    <option>Me + 2</option>
                  </select>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-rose-600 text-white rounded-3xl font-bold text-xl shadow-lg shadow-rose-200 hover:bg-rose-700 transition-colors"
                >
                  Send RSVP
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-slate-400 border-t border-rose-50">
        <div className="flex justify-center space-x-6 mb-6 text-rose-300">
          <Heart size={20} />
          <Heart size={20} className="fill-rose-300" />
          <Heart size={20} />
        </div>
        <p className="text-sm tracking-widest uppercase font-bold">Made with love for the best birthday ever</p>
        <p className="mt-2 text-xs opacity-60 italic">See you in September!</p>
      </footer>
    </div>
  );
}

