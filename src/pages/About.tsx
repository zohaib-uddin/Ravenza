import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Scissors, Users, Compass, Layers, CheckCircle2 } from 'lucide-react';

import heroImg from '../images/ab1.jfif';
import fabricImg from '../images/abt2.jfif';
import designImg from '../images/abt3.jfif';
import craftImg from '../images/abt4.jfif';
import communityImg from '../images/abt5.jfif';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function About() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      
      {/* ✅ NEW: Top Header Section (Similar to Contact Page but White) */}
      <div className="bg-white text-black py-16 text-center border-b border-gray-100">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tight">About Ravenza</h1>
          <p className="text-gray-500 mt-3 max-w-md mx-auto text-sm md:text-base font-medium">
            Discover the story, craftsmanship, and vision behind Pakistan's premium streetwear brand.
          </p>
        </motion.div>
      </div>

      {/* SECTION 1: Brand Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 text-xs font-bold tracking-widest uppercase">
                <Sparkles size={12} className="text-black" />
                <span>The Ravenza Story</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-neutral-950 uppercase leading-none">
                Born From The Streets. <br className="hidden sm:inline" />
                <span className="text-neutral-500 font-light">Crafted For The Bold.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
                Founded with an unapologetic vision, Ravenza is Pakistan's definitive luxury streetwear collective. We dismantle cookie-cutter fast fashion to engineer drop-shoulder silhouettes rooted in contemporary urban culture.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link to="/shop" className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer">
                  Explore Current Drops <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-5 relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200/90 shadow-sm bg-neutral-100">
                <img src={heroImg} alt="Ravenza Streetwear Origin" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Fabric Architecture */}
      <section className="py-16 sm:py-24 bg-neutral-50/60 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 shadow-sm bg-neutral-100">
                <img src={fabricImg} alt="Ravenza Fabric Texture" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                <Layers size={15} className="text-black" />
                <span>Textile Science & Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-neutral-950 uppercase">
                Heavyweight GSM & Engineered Comfort
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                True streetwear begins in the weave. Every Ravenza drop is cut from proprietary high-density fabrics engineered to endure years of wear while feeling cloud-soft against the skin.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-neutral-200 shadow-2xs">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 mb-1">Pre-Shrunk Bio-Wash</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">Zero-shrink bio-enzymes ensuring consistent fits from Day 1 to Day 1,000.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-neutral-200 shadow-2xs">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 mb-1">Reinforced Ribbing</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">Heavy-gauge collar ribbing and twin-needle stitches for pristine structure.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Design Philosophy */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                <Compass size={15} className="text-black" />
                <span>Design Philosophy</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-neutral-950 uppercase">
                Bespoke Silhouettes & The Drop Shoulder Fit
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Streetwear is personal armor. Our design team obsessively prototypes every dimension: the subtle drop of the shoulder line and the cropped waist break designed to elevate your sneaker rotation.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3 text-xs sm:text-sm text-neutral-700">
                  <CheckCircle2 size={18} className="text-black flex-shrink-0 mt-0.5" />
                  <span><strong>Signature Boxy Cut:</strong> Engineered drape that complements all body frames.</span>
                </li>
                <li className="flex items-start gap-3 text-xs sm:text-sm text-neutral-700">
                  <CheckCircle2 size={18} className="text-black flex-shrink-0 mt-0.5" />
                  <span><strong>Screen-Printed Durability:</strong> High-definition prints that never crack or fade.</span>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 shadow-sm bg-neutral-100">
                <img src={designImg} alt="Ravenza Design Aesthetics" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Homegrown Craftsmanship */}
      <section className="py-16 sm:py-24 bg-neutral-50/60 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 shadow-sm bg-neutral-100">
                <img src={craftImg} alt="Pakistani Textile Craftsmanship" className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                <Scissors size={15} className="text-black" />
                <span>Homegrown Pride</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-neutral-950 uppercase">
                Ethical Production & Local Artisan Mastery
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Pakistan possesses some of the finest cotton fields on earth. At Ravenza, we take immense pride in crafting our collections right here at home—partnering directly with ethical factories in Punjab and Sindh.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Community */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                <Users size={15} className="text-black" />
                <span>The Movement</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-neutral-950 uppercase">
                Join The Collective: Unapologetic Expression
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Ravenza is an open community of artists, skaters, and rebels who refuse to conform. When you wear Ravenza, you represent an entire generation claiming its identity.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link to="/shop" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer">
                  Shop Latest Drops <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
            <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 shadow-sm bg-neutral-100">
                <img src={communityImg} alt="Ravenza Streetwear Community" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}