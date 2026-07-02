import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Heart, Truck, Palette, Gem, ShieldCheck } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    title: 'Handmade with Love',
    description: 'Every piece is lovingly handcrafted by skilled artisans, ensuring no two gifts are ever exactly alike.',
    gradient: 'linear-gradient(135deg, #f0b8d0 0%, #d4bfea 100%)',
    iconColor: '#B497D6',
  },
  {
    icon: Gem,
    title: 'Premium Quality',
    description: 'Luxury ribbons, artisanal chocolates, imported blooms, and hand-picked décor — only the finest.',
    gradient: 'linear-gradient(135deg, #d4bfea 0%, #B497D6 100%)',
    iconColor: '#9070c0',
  },
  {
    icon: Palette,
    title: 'Customized Gifts',
    description: 'Add names, messages, colour themes, or favourite treats. Make it unmistakably theirs.',
    gradient: 'linear-gradient(135deg, #e8d5a3 0%, #c9a84c 100%)',
    iconColor: '#c9a84c',
  },
  {
    icon: Sparkles,
    title: 'Affordable Pricing',
    description: 'Luxury doesn\'t have to break the bank. We offer beautiful gifts for every budget.',
    gradient: 'linear-gradient(135deg, #fce8f1 0%, #f0b8d0 100%)',
    iconColor: '#e07aaa',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Carefully packed and delivered on schedule, because special moments wait for no one.',
    gradient: 'linear-gradient(135deg, #B497D6 0%, #9070c0 100%)',
    iconColor: '#B497D6',
  },
  {
    icon: ShieldCheck,
    title: 'Customer Satisfaction',
    description: 'Over 500+ happy customers and counting. Real reviews, real smiles, real celebrations.',
    gradient: 'linear-gradient(135deg, #c9a84c 0%, #e8d5a3 100%)',
    iconColor: '#c9a84c',
  },
];

function ReasonCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="group relative flex flex-col gap-5 p-7 transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,238,248,0.85) 100%)',
        borderRadius: '24px',
        border: '1px solid rgba(180,151,214,0.25)',
        boxShadow: '0 4px 24px rgba(180,151,214,0.1)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 16px 48px rgba(180,151,214,0.25)';
        e.currentTarget.style.borderColor = 'rgba(180,151,214,0.45)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(180,151,214,0.1)';
        e.currentTarget.style.borderColor = 'rgba(180,151,214,0.25)';
      }}
    >
      {/* Top gradient accent */}
      <div
        className="absolute left-0 right-0 top-0 h-1 rounded-t-[24px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: item.gradient }}
      />

      {/* Icon */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl"
        style={{ background: item.gradient, boxShadow: '0 4px 16px rgba(180,151,214,0.3)' }}
      >
        <Icon size={22} strokeWidth={1.8} color="#ffffff" />
      </div>

      <div>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '22px',
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '0.01em',
            color: '#2d1b4e',
          }}
        >
          {item.title}
        </h3>
        <p
          className="mt-2"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.6,
            color: '#8b7aa0',
          }}
        >
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhyChooseUsSection() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });

  return (
    <section
      id="why-choose-us"
      className="relative w-full px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundColor: '#fdf8f5' }}
    >
      {/* Subtle background blobs */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #d4bfea 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #f0b8d0 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        {/* Section header */}
        <div ref={headingRef} className="mb-16 md:mb-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em]"
            style={{ fontFamily: "'Jost', sans-serif", color: '#B497D6' }}
          >
            Why Choose Us
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[640px] mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(38px, 5vw, 62px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#2d1b4e',
            }}
          >
            Crafted for Moments
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 50%, #f0b8d0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              that Matter
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[500px] mx-auto"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.6,
              color: '#8b7aa0',
            }}
          >
            From luxury hampers to surprise boxes — every detail is designed to delight.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <ReasonCard key={r.title} item={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
