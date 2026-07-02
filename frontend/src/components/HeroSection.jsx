import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Phone, MessageCircle } from 'lucide-react';
import heroImg from '../assets/handmade_gift_hamper_luxury_elegant.jpg';

const PHONE = '+918200011921';
const WA_MSG = encodeURIComponent("Hi! I'd like to order a handmade gift 🎁 Please share more details.");

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100vh', backgroundColor: '#fdf8f5' }}
    >
      {/* Soft gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #f5eef8 0%, #fce8f1 30%, #fdf8f5 60%, #f0e8f8 100%)',
        }}
      />

      {/* Decorative blobs */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle, #d4bfea 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-[-5%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #f0b8d0 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute top-[30%] left-[5%] w-[300px] h-[300px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #e8d5a3 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 py-24 md:px-12 lg:px-20 gap-12 lg:gap-20 max-w-7xl mx-auto">
        {/* Left: Text */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8"
            style={{
              background: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(180,151,214,0.35)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 2px 12px rgba(180,151,214,0.2)',
            }}
          >
            <Sparkles size={14} style={{ color: '#c9a84c' }} />
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '13px',
                fontWeight: 500,
                color: '#8b7aa0',
                letterSpacing: '0.05em',
              }}
            >
              Handmade with Love & Creativity ❤️
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(44px, 7vw, 88px)',
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              color: '#2d1b4e',
              maxWidth: '680px',
            }}
          >
            Creating{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 50%, #f0b8d0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Beautiful
            </span>
            <br />
            Gift Moments
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 max-w-lg"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.6,
              color: '#8b7aa0',
              letterSpacing: '0.01em',
            }}
          >
            Handmade Hampers • Decor • Surprise Boxes • Customized Gifts
            <br />
            <span style={{ color: '#B497D6', fontWeight: 500 }}>
              Birthdays • Anniversaries • Weddings • Baby Showers • Festivals
            </span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-10"
          >
            <a
              href="#products"
              onClick={(e) => { e.preventDefault(); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold transition-all duration-300 active:scale-95"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 100%)',
                color: '#ffffff',
                boxShadow: '0 6px 24px rgba(180,151,214,0.45)',
                letterSpacing: '0.03em',
              }}
            >
              Shop Now
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={`https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold transition-all duration-300 active:scale-95"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: 'rgba(255,255,255,0.85)',
                color: '#2d1b4e',
                border: '1.5px solid rgba(180,151,214,0.4)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 16px rgba(180,151,214,0.15)',
                letterSpacing: '0.03em',
              }}
            >
              <MessageCircle size={16} style={{ color: '#22c55e' }} />
              Order on WhatsApp
            </a>
          </motion.div>

          {/* Call Now */}
          <motion.a
            href={`tel:${PHONE}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium transition-colors duration-200"
            style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
          >
            <Phone size={14} style={{ color: '#B497D6' }} />
            Call Now: +91 8200011921
          </motion.a>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-8 mt-12"
          >
            {[
              { value: '500+', label: 'Happy Customers' },
              { value: '100%', label: 'Handmade' },
              { value: '50+', label: 'Gift Designs' },
              { value: '4.9★', label: 'Avg Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '32px',
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                    background: 'linear-gradient(135deg, #c9a84c 0%, #e8d5a3 50%, #c9a84c 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    color: '#8b7aa0',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 relative w-full max-w-[520px]"
        >
          {/* Decorative ring */}
          <div
            className="absolute inset-[-20px] rounded-[40px]"
            style={{
              background: 'linear-gradient(135deg, rgba(180,151,214,0.3) 0%, rgba(240,184,208,0.2) 50%, rgba(201,168,76,0.2) 100%)',
              filter: 'blur(1px)',
            }}
          />
          {/* Image container */}
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: '32px',
              boxShadow: '0 24px 80px rgba(180,151,214,0.3), 0 8px 32px rgba(180,151,214,0.2)',
            }}
          >
            <img
              src={heroImg}
              alt="Luxury handmade gift hamper by SS Celebration Studio"
              className="w-full h-full object-cover"
              style={{ aspectRatio: '4/5' }}
            />
            {/* Overlay gradient */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, transparent 50%, rgba(45,27,78,0.35) 100%)',
              }}
            />
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="absolute bottom-6 left-6 right-6 rounded-2xl px-5 py-4"
              style={{
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(180,151,214,0.3)',
                boxShadow: '0 8px 32px rgba(180,151,214,0.2)',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#2d1b4e',
                  letterSpacing: '0.01em',
                }}
              >
                SS Celebration Studio
              </p>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  color: '#8b7aa0',
                  marginTop: '2px',
                  letterSpacing: '0.05em',
                }}
              >
                ✨ Every gift crafted with love
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: 'linear-gradient(180deg, transparent 0%, #fdf8f5 100%)' }}
      />
    </section>
  );
}
