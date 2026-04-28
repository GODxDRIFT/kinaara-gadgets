import { useState, useEffect } from 'react';
import { 
  Zap, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  ArrowRight, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook,
  Twitter,
  Clock,
  Star,
  ChevronRight,
  MessageCircle,
  LayoutGrid,
  Smartphone,
  Cpu,
  Unplug
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const categories = [
    { name: "Extension Boards & Surge Protectors", icon: <Unplug className="w-8 h-8 text-brand-gold" />, desc: "High-quality boards for all your power needs." },
    { name: "Smart Lighting Solutions", icon: <Zap className="w-8 h-8 text-brand-gold" />, desc: "Intelligent lighting for modern homes." },
    { name: "Power Banks & Chargers", icon: <Smartphone className="w-8 h-8 text-brand-gold" />, desc: "Fast charging on the go." },
    { name: "Cables & Connectors", icon: <Cpu className="w-8 h-8 text-brand-gold" />, desc: "Durable cables that last longer." },
    { name: "Home Electrical Essentials", icon: <LayoutGrid className="w-8 h-8 text-brand-gold" />, desc: "Switches, sockets and more." },
    { name: "Business & Office Solutions", icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />, desc: "Heavy-duty solutions for workspaces." }
  ];

  const featuredProducts = [
    { id: 1, name: "Heavy Duty Extension Board 6-Socket", price: 799, mrp: 1499, off: "47% OFF", rating: 4.8 },
    { id: 2, name: "Fast Charging USB-C Cable 3m", price: 399, mrp: 899, off: "55% OFF", rating: 4.5 },
    { id: 3, name: "Smart LED Bulb Pack of 4", price: 999, mrp: 1800, off: "44% OFF", rating: 4.7 },
    { id: 4, name: "20,000mAh Power Bank", price: 1499, mrp: 2550, off: "41% OFF", rating: 4.9 }
  ];

  const testimonials = [
    { text: "Ordered an extension board and it arrived in 2 days. Premium quality, exactly as described!", author: "Rahul M., Delhi" },
    { text: "Finally found a reliable gadget store online. The cables are super sturdy and fast charging works perfectly.", author: "Priya K., Mumbai" },
    { text: "Great customer support. Had a small issue and they resolved it instantly. Will order again!", author: "Amit S., Bangalore" }
  ];

  return (
    <div className="min-h-screen bg-brand-cream selection:bg-brand-gold selection:text-brand-maroon pattern-mandala">
      {/* 1. NAVBAR */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-3 shadow-xl' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center overflow-hidden shadow-md border border-brand-maroon/5">
               <img 
                src="input_file_0.png" 
                alt="Logo" 
                className="w-full h-full object-contain p-1"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.insertAdjacentHTML('afterbegin', '<span class="font-bold text-brand-maroon text-2xl">K</span>');
                }}
              />
            </div>
            <span className="text-xl font-display font-bold tracking-tight uppercase hidden sm:block text-brand-maroon">
              Kinaara <span className="text-brand-saffron">Gadgets</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-semibold text-sm lg:text-base text-brand-dark-maroon">
            <a href="#home" className="hover:text-brand-saffron transition-colors">Home</a>
            <a href="#products" className="hover:text-brand-saffron transition-colors">Products</a>
            <a href="#about" className="hover:text-brand-saffron transition-colors">About Us</a>
            <a href="#why" className="hover:text-brand-saffron transition-colors">Why Us</a>
            <a href="#contact" className="hover:text-brand-saffron transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block px-6 py-2.5 bg-brand-maroon text-brand-gold font-bold rounded-full hover:scale-105 active:scale-95 transition-all glow-maroon shadow-lg shadow-brand-maroon/20 text-sm border border-brand-gold/20">
              Get a Quote
            </button>
            <button 
              className="md:hidden text-brand-maroon hover:text-brand-saffron transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/10 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 font-medium">
                <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-yellow">Home</a>
                <a href="#products" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-yellow">Products</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-yellow">About Us</a>
                <a href="#why" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-yellow">Why Us</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-yellow">Contact</a>
                <button className="mt-2 w-full py-3 bg-brand-yellow text-brand-blue font-bold rounded-xl">
                  Get a Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden pattern-mandala">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-brand-maroon/5 via-brand-cream to-brand-cream"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-maroon text-brand-gold rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-lg">
              <Zap size={14} className="fill-brand-gold" /> New Delhi's Rising Gadget Brand
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-brand-dark-maroon">
              Power Your Home & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-maroon via-brand-saffron to-brand-maroon">
                Business with Smart Solutions
              </span>
            </h1>
            <p className="text-lg md:text-xl text-brand-maroon/70 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              From electrical essentials to cutting-edge gadgets — Kinaara brings reliability and innovation to every corner of your space.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <button className="w-full sm:w-auto px-10 py-4 INDIAN-GRADIENT bg-brand-maroon text-brand-gold font-bold rounded-xl hover:scale-105 active:scale-95 transition-all text-lg shadow-xl shadow-brand-maroon/20 glow-maroon">
                Shop Now
              </button>
              <button className="w-full sm:w-auto px-10 py-4 border-2 border-brand-maroon/20 text-brand-maroon rounded-xl font-bold hover:bg-brand-maroon/5 transition-all text-lg">
                View Products
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs md:text-sm text-brand-maroon/60 font-bold border-t border-brand-maroon/10 pt-8">
              <div className="flex items-center gap-2"><Zap size={16} className="text-brand-saffron" /> Premium Quality</div>
              <div className="flex items-center gap-2"><Truck size={16} className="text-brand-saffron" /> Pan-India Delivery</div>
              <div className="flex items-center gap-2 font-bold px-2 py-0.5 bg-brand-maroon/5 rounded">4.8 ★ Rating</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full max-w-lg mx-auto">
              {/* Product Mockup Frame */}
              <div className="relative bg-white p-4 rounded-[2rem] shadow-2xl border border-brand-maroon/5 animate-float glow-maroon">
                <div className="aspect-[4/5] bg-brand-maroon rounded-[1.5rem] flex items-center justify-center overflow-hidden border-4 border-brand-gold/10 group relative">
                   <div className="absolute inset-0 pattern-mandala opacity-20"></div>
                   <div className="flex flex-col items-center gap-4 text-brand-gold">
                      <Unplug size={120} strokeWidth={1} className="animate-pulse drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]" />
                      <span className="font-display text-2xl font-bold tracking-[0.3em] opacity-80">KINAARA</span>
                   </div>
                </div>
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -top-6 -right-6 w-28 h-28 bg-brand-gold border-4 border-white rounded-3xl flex items-center justify-center p-4 z-20 shadow-xl"
                >
                  <div className="text-center">
                    <span className="block text-2xl font-black text-brand-maroon">47%</span>
                    <span className="block text-[10px] uppercase font-bold tracking-tighter text-brand-dark-maroon">OFF NOW</span>
                  </div>
                </motion.div>
                <div className="absolute -bottom-8 -left-8 glass px-6 py-4 rounded-2xl flex items-center gap-4 z-20 shadow-xl border-brand-maroon/10">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <Truck className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-brand-dark-maroon">Secure Delivery</span>
                    <span className="block text-[10px] text-green-600 font-bold uppercase tracking-wider">Free Shipping</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. MARQUEE STRIP */}
      <div className="py-5 bg-brand-maroon border-y border-brand-gold/30 overflow-hidden relative z-20 shadow-2xl">
        <div className="flex animate-marquee whitespace-nowrap">
          <div className="flex items-center gap-12 px-6">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="flex items-center gap-8 text-brand-gold font-display font-bold text-lg lg:text-xl uppercase tracking-[0.2em] leading-none">
                <Zap className="fill-brand-gold" size={24} /> 🇮🇳 FREE SHIPPING ACROSS INDIA
                <span className="block w-2.5 h-2.5 rounded-full bg-brand-saffron"></span>
                COD AVAILABLE
                <span className="block w-2.5 h-2.5 rounded-full bg-white"></span>
                PREMIUM QUALITY GUARANTEED
                <span className="block w-2.5 h-2.5 rounded-full bg-green-500"></span>
                EASY RETURNS
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. PRODUCT CATEGORIES */}
      <section id="products" className="py-24 bg-white relative pattern-mandala">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-brand-maroon">Our Product Range</h2>
            <div className="w-24 h-1.5 bg-brand-saffron mx-auto rounded-full mb-6"></div>
            <p className="text-brand-maroon/60 max-w-xl mx-auto font-medium">Everything you need for a powered-up home and workspace</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12 }}
                className="group p-8 rounded-[2.5rem] bg-brand-cream border border-brand-maroon/5 hover:border-brand-saffron/30 transition-all duration-500 cursor-pointer shadow-lg hover:shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-saffron/5 blur-3xl rounded-full group-hover:bg-brand-saffron/10 transition-all"></div>
                <div className="mb-6 bg-brand-maroon/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover: INDIAN-GRADIENT group-hover:bg-brand-maroon group-hover:text-brand-gold transition-all duration-500">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-3 text-brand-dark-maroon group-hover:text-brand-maroon transition-colors">{cat.name}</h3>
                <p className="text-brand-maroon/60 text-sm mb-6 leading-relaxed font-medium">{cat.desc}</p>
                <div className="flex items-center gap-2 text-brand-maroon font-black text-sm tracking-widest uppercase">
                  Explore <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform text-brand-saffron" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS */}
      <section className="py-24 bg-brand-cream relative overflow-hidden pattern-mandala">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <motion.div {...fadeIn} className="flex flex-col md:flex-row md:items-end justify-between items-center gap-6 mb-16 text-center md:text-left">
            <div>
              <h2 className="text-4xl font-display font-bold mb-2 text-brand-maroon">Best Sellers</h2>
              <p className="text-brand-maroon/60 font-semibold italic">Our customer favorites this season ⚡</p>
            </div>
            <button className="flex items-center gap-2 px-8 py-3 INDIAN-GRADIENT bg-brand-maroon text-brand-gold rounded-full hover:shadow-2xl transition-all font-black uppercase tracking-widest text-xs">
              View All Shop <ArrowRight size={16} />
            </button>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((prod, i) => (
              <motion.div 
                key={prod.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white p-2 rounded-[2.5rem] shadow-lg border border-brand-maroon/5 hover:shadow-2xl transition-all"
              >
                <div className="relative aspect-square rounded-[2rem] bg-brand-cream border border-brand-maroon/5 overflow-hidden mb-4 p-4 flex items-center justify-center">
                  <div className="absolute top-4 left-4 px-3 py-1 bg-brand-maroon text-brand-gold text-[10px] font-black rounded-lg uppercase tracking-wider shadow-lg z-10">
                    {prod.off}
                  </div>
                  {/* Stylized Product Placeholder */}
                  <div className="w-full h-full rounded-2xl bg-white flex flex-col items-center justify-center gap-3 border border-brand-maroon/5 group-hover:scale-105 transition-transform duration-500 shadow-inner">
                    <div className="pattern-mandala absolute inset-0 opacity-10"></div>
                    <LayoutGrid size={48} className="text-brand-maroon/20 relative z-10" />
                    <span className="text-[10px] uppercase tracking-widest text-brand-maroon/40 font-black px-4 text-center relative z-10">{prod.name}</span>
                  </div>
                  <button className="absolute bottom-4 left-4 right-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 py-3 bg-brand-maroon text-brand-gold font-black rounded-xl text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl z-20">
                    <ShoppingBag size={14} /> Add to Cart
                  </button>
                </div>
                <div className="px-4 pb-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, star) => (
                      <Star key={star} size={10} className={star < 4 ? "fill-brand-gold text-brand-gold" : "fill-brand-maroon/10 text-brand-maroon/10"} />
                    ))}
                    <span className="text-[10px] text-brand-maroon/40 ml-1 font-black leading-none">{prod.rating}</span>
                  </div>
                  <h3 className="font-bold text-sm mb-3 line-clamp-1 text-brand-dark-maroon group-hover:text-brand-maroon transition-colors">{prod.name}</h3>
                  <div className="flex items-center gap-3 mt-auto">
                    <span className="text-brand-maroon font-black text-xl leading-none tracking-tight">₹{prod.price}</span>
                    <span className="text-brand-maroon/30 text-xs line-through font-bold">₹{prod.mrp}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE KINAARA */}
      <section id="why" className="py-24 bg-brand-cream relative pattern-mandala">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <motion.div {...fadeIn} className="flex-1">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-brand-maroon">Why Thousands Trust Kinaara</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-brand-dark-maroon">
                <div className="space-y-4 p-6 glass rounded-3xl glow-maroon">
                  <div className="w-14 h-14 bg-brand-maroon text-brand-gold rounded-2xl flex items-center justify-center shadow-lg">
                    <Zap className="fill-brand-gold" size={24} />
                  </div>
                  <h3 className="font-black text-xl">Premium Quality</h3>
                  <p className="text-brand-maroon/60 text-sm leading-relaxed font-medium">Every product tested for safety and durability before it reaches you.</p>
                </div>
                <div className="space-y-4 p-6 glass rounded-3xl glow-maroon">
                  <div className="w-14 h-14 bg-brand-saffron text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <Truck size={24} />
                  </div>
                  <h3 className="font-black text-xl">Pan-India Delivery</h3>
                  <p className="text-brand-maroon/60 text-sm leading-relaxed font-medium">Free shipping on all orders. Fast, reliable delivery across India.</p>
                </div>
                <div className="space-y-4 p-6 glass rounded-3xl glow-maroon">
                  <div className="w-14 h-14 bg-green-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <ShieldCheck size={24} />
                  </div>
                  <h3 className="font-black text-xl">Best Prices</h3>
                  <p className="text-brand-maroon/60 text-sm leading-relaxed font-medium">0% fee on online payments. COD available. No hidden charges.</p>
                </div>
                <div className="space-y-4 p-6 glass rounded-3xl glow-maroon">
                  <div className="w-14 h-14 bg-brand-maroon/10 text-brand-maroon rounded-2xl flex items-center justify-center shadow-md">
                    <ArrowRight size={24} />
                  </div>
                  <h3 className="font-black text-xl">Easy Returns</h3>
                  <p className="text-brand-maroon/60 text-sm leading-relaxed font-medium">Hassle-free return and exchange policy. Your satisfaction guaranteed.</p>
                </div>
              </div>

              <div className="mt-12 p-10 bg-brand-maroon rounded-[2.5rem] grid grid-cols-2 md:grid-cols-4 gap-8 text-center shadow-2xl border-4 border-brand-gold/10">
                <div>
                  <span className="block text-3xl font-display font-black text-brand-gold">896+</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold/60 font-bold">Happy Clients</span>
                </div>
                <div>
                  <span className="block text-3xl font-display font-black text-brand-gold">2+</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold/60 font-bold">Years Exp</span>
                </div>
                <div>
                  <span className="block text-3xl font-display font-black text-brand-gold">100%</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold/60 font-bold">Genuine</span>
                </div>
                <div>
                  <span className="block text-3xl font-display font-black text-brand-gold">4.8★</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold/60 font-bold">Avg Rating</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="flex-1 relative"
            >
              <div className="w-full aspect-square max-w-md mx-auto relative group">
                <div className="absolute inset-0 bg-brand-gold/20 rounded-[4rem] rotate-6 group-hover:rotate-12 transition-transform duration-700 shadow-2xl"></div>
                <div className="relative inset-0 w-full h-full bg-brand-maroon backdrop-blur-xl border-8 border-brand-gold/10 rounded-[4rem] flex items-center justify-center overflow-hidden shadow-2xl shadow-brand-maroon/50">
                  <div className="absolute inset-0 pattern-mandala opacity-20"></div>
                  <div className="flex flex-col items-center">
                    <Zap size={140} strokeWidth={0.5} className="text-brand-gold mb-8 animate-pulse drop-shadow-[0_0_20px_rgba(255,215,0,0.4)]" />
                    <span className="font-display text-4xl font-black italic tracking-[0.5em] text-brand-gold opacity-10">KINAARA</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. ABOUT US */}
      <section id="about" className="py-24 bg-white relative pattern-mandala">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, rotate: -10 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="flex-1 flex justify-center lg:justify-start"
            >
              <div className="relative">
                 <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-br from-brand-gold to-brand-saffron flex items-center justify-center text-5xl sm:text-7xl font-display font-black text-brand-maroon shadow-2xl relative z-10 border-8 border-white group transition-transform hover:scale-105 duration-500">
                   BR
                 </div>
                 <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-brand-maroon flex items-center justify-center text-5xl sm:text-7xl font-display font-black text-brand-gold shadow-2xl absolute -bottom-16 -right-16 z-20 border-8 border-white hover:z-30 transition-all hover:scale-105 duration-500">
                   SS
                 </div>
                 <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-maroon/5 blur-3xl rounded-full animate-pulse"></div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="flex-1 space-y-8">
              <div>
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-brand-dark-maroon leading-tight">Built with Passion, <br /><span className="text-brand-maroon italic">Powered by Purpose</span></h2>
                <p className="text-brand-maroon/80 leading-relaxed text-xl font-medium tracking-tight">
                  "Kinaara Gadgets was founded by Bharti and Srishti — two young entrepreneurs from Delhi with a simple mission: make quality electrical products accessible and affordable for every Indian home and business."
                </p>
                <p className="text-brand-maroon/60 mt-6 leading-relaxed font-medium">
                  What started as a small dream in Rohini is now powering hundreds of homes across India. We believe in high-quality standards and building a brand that customers can rely on for years.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="bg-brand-cream border border-brand-maroon/10 px-8 py-5 rounded-[2rem] shadow-lg">
                  <span className="block font-black text-xl text-brand-maroon mb-1">Bharti Rawat</span>
                  <span className="text-xs uppercase tracking-widest text-brand-saffron font-bold">Co-Founder</span>
                </div>
                <div className="bg-brand-cream border border-brand-maroon/10 px-8 py-5 rounded-[2rem] shadow-lg">
                  <span className="block font-black text-xl text-brand-maroon mb-1">Srishti</span>
                  <span className="text-xs uppercase tracking-widest text-brand-saffron font-bold">Co-Founder</span>
                </div>
              </div>

              <button className="flex items-center gap-4 text-brand-maroon font-black group text-lg uppercase tracking-widest border-b-4 border-brand-gold pb-2 max-w-fit hover:text-brand-saffron transition-all">
                Our Journey on Instagram <Instagram size={24} className="group-hover:rotate-12 transition-transform text-brand-saffron" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-24 bg-brand-maroon relative overflow-hidden pattern-mandala">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <motion.div {...fadeIn} className="text-center mb-16 pt-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-brand-gold">What Our Customers Say</h2>
            <div className="w-24 h-1.5 bg-brand-saffron mx-auto rounded-full shadow-lg shadow-brand-saffron/30"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10 relative group hover:bg-white/20 transition-all cursor-default h-full flex flex-col shadow-2xl"
              >
                <div className="mb-6">
                  <MessageCircle size={48} className="text-brand-gold fill-brand-gold/10" />
                </div>
                <p className="text-brand-cream/80 leading-relaxed mb-8 flex-grow italic font-medium">"{t.text}"</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-8 mt-auto">
                  <div>
                    <span className="block font-black text-brand-gold uppercase tracking-widest text-sm mb-1">{t.author}</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, s) => <Star key={s} size={12} className="fill-brand-gold text-brand-gold" />)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-brand-cream relative pattern-mandala">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <motion.div {...fadeIn} className="flex-1 space-y-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-brand-dark-maroon">Get in Touch <span className="text-brand-saffron">⚡</span></h2>
                <div className="w-16 h-1.5 bg-brand-maroon rounded-full mb-8"></div>
                <p className="text-brand-maroon/60 font-medium text-lg leading-relaxed italic">Have questions about our products? Need a custom order for your workspace? We are always here to help.</p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-brand-maroon text-brand-gold rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className="block font-black text-brand-dark-maroon uppercase tracking-widest text-xs mb-1">Our Location</span>
                    <p className="text-brand-maroon/70 text-sm font-semibold leading-relaxed">House No 113, Pocket 16, Sector 20, <br />Rohini, Delhi — 110086</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-brand-maroon text-brand-gold rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="block font-black text-brand-dark-maroon uppercase tracking-widest text-xs mb-1">Call Us</span>
                    <p className="text-brand-maroon/70 text-lg font-black tracking-widest">+91 7678543642</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-brand-maroon text-brand-gold rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <span className="block font-black text-brand-dark-maroon uppercase tracking-widest text-xs mb-1">Business Hours</span>
                    <p className="text-brand-maroon/70 text-sm font-semibold italic">Mon–Sat: 10 AM – 7 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="flex-1 bg-white p-10 sm:p-12 rounded-[3.5rem] border border-brand-maroon/5 shadow-[0_35px_60px_-15px_rgba(93,14,30,0.1)] relative"
            >
              <form className="space-y-8 flex flex-col h-full" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-brand-maroon/40 font-black ml-1">Full Name</label>
                    <input type="text" className="w-full bg-brand-cream border border-brand-maroon/10 focus:border-brand-maroon/50 rounded-2xl px-6 py-4 outline-none transition-all font-semibold text-brand-maroon" placeholder="Bharti Rawat" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-brand-maroon/40 font-black ml-1">Phone / Email</label>
                    <input type="text" className="w-full bg-brand-cream border border-brand-maroon/10 focus:border-brand-maroon/50 rounded-2xl px-6 py-4 outline-none transition-all font-semibold text-brand-maroon" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-3 flex-grow">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-brand-maroon/40 font-black ml-1">Your Message</label>
                  <textarea className="w-full h-40 sm:h-52 bg-brand-cream border border-brand-maroon/10 focus:border-brand-maroon/50 rounded-2xl px-6 py-4 outline-none transition-all resize-none font-semibold text-brand-maroon" placeholder="I'm interested in wholesale orders..."></textarea>
                </div>
                <button className="w-full py-5 INDIAN-GRADIENT bg-brand-maroon text-brand-gold font-display font-black text-xl uppercase tracking-widest rounded-[2rem] hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-brand-maroon/20 glow-maroon">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>

          <motion.div {...fadeIn} className="mt-20 w-full h-[400px] rounded-[3rem] overflow-hidden border border-white/10 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13994.484218844837!2d77.0694!3d28.7180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d069b7b99372d%3A0xc47e30d1d6682de9!2sSector%2020%2C%20Rohini%2C%20Delhi%2C%20110086!5e0!3m2!1sen!2sin!4v1714298000000!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
             </iframe>
          </motion.div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="pt-20 pb-10 bg-brand-dark border-t border-brand-yellow/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden border border-brand-gold/20">
                  <span className="font-bold text-brand-maroon text-xl">K</span>
                </div>
                <span className="text-xl font-display font-black tracking-widest uppercase">Kinaara <span className="text-brand-saffron">Gadgets</span></span>
              </div>
              <p className="text-brand-gold/60 text-sm leading-relaxed font-medium italic">
                Leading electronics and electrical solutions startup based in New Delhi. Founded by women entrepreneurs dedicated to quality.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full INDIAN-GRADIENT flex items-center justify-center hover:scale-110 transition-transform shadow-lg"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full INDIAN-GRADIENT flex items-center justify-center hover:scale-110 transition-transform shadow-lg"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full INDIAN-GRADIENT flex items-center justify-center hover:scale-110 transition-transform shadow-lg"><Twitter size={18} /></a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-white uppercase tracking-[0.2em] text-xs mb-8">Quick Links</h4>
              <ul className="space-y-4 text-brand-gold/60 text-sm font-bold">
                <li><a href="#home" className="hover:text-brand-saffron transition-colors">Home</a></li>
                <li><a href="#products" className="hover:text-brand-saffron transition-colors">Products</a></li>
                <li><a href="#about" className="hover:text-brand-saffron transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-brand-saffron transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-white uppercase tracking-[0.2em] text-xs mb-8">Categories</h4>
              <ul className="space-y-4 text-brand-gold/60 text-sm font-bold">
                <li><a href="#" className="hover:text-brand-saffron transition-colors">Extension Boards</a></li>
                <li><a href="#" className="hover:text-brand-saffron transition-colors">Smart Lighting</a></li>
                <li><a href="#" className="hover:text-brand-saffron transition-colors">Power Banks</a></li>
                <li><a href="#" className="hover:text-brand-saffron transition-colors">Home Essentials</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-black text-white uppercase tracking-[0.2em] text-xs mb-8">Newsletter</h4>
              <p className="text-brand-gold/60 text-sm italic font-medium">Join our mailing list for updates and festive offers.</p>
              <div className="flex gap-2">
                 <input type="email" placeholder="email@example.com" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm flex-grow outline-none focus:border-brand-gold/30 text-white font-semibold" />
                 <button className="bg-brand-maroon text-brand-gold font-black px-6 py-3 rounded-xl text-xs hover:scale-105 transition-all shadow-lg glow-maroon">Join</button>
              </div>
            </div>
          </div>

          <div className="border-t border-brand-gold/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] sm:text-xs text-brand-gold/40 font-black uppercase tracking-[0.3em]">
            <p>© 2025 Kinaara Gadgets. All Rights Reserved.</p>
            <p>Made with <Zap size={14} className="inline fill-brand-saffron text-brand-saffron mx-1" /> in Delhi</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a 
        href="https://wa.me/917678543642" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl z-50 hover:scale-110 active:scale-95 transition-all glow-gold group"
      >
        <MessageCircle className="text-white w-8 h-8 fill-white/10" />
        <span className="absolute right-full mr-4 px-4 py-2 bg-white text-brand-maroon rounded-xl text-xs font-black opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-2xl border border-brand-maroon/5">
          Chat with us!
        </span>
      </a>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #3D0B14;
        }
        ::-webkit-scrollbar-thumb {
          background: #5D0E1E;
          border-radius: 10px;
          border: 2px solid #3D0B14;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #FFD700;
        }
      `}</style>
    </div>
  );
}
