import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import anniversaryImg from '../assets/anniversary_gift_box_luxury.jpg';
import babyShowerImg from '../assets/baby_shower_gift_hamper_pastel.jpg';
import birthdayImg from '../assets/birthday_gift_hamper_elegant.jpg';
import festivalImg from '../assets/festival_gift_hamper_indian.jpg';
import weddingImg from '../assets/wedding_gift_box_elegant_white.jpg';
import handmadeImg from '../assets/handmade_crafts_gifts_studio.jpg';
import hamperImg from '../assets/luxury_gift_hamper_pink_ribbon.jpg';
import surpriseImg from '../assets/handmade_surprise_box_flowers.jpg';
import lavenderImg from '../assets/purple_lavender_gift_box_handmade.jpg';

const CATEGORIES = [
  { id: 1, name: 'Gift Hampers', description: 'Curated luxury hampers for every occasion', image: hamperImg, tag: 'Best Seller' },
  { id: 2, name: 'Surprise Boxes', description: 'Magical boxes filled with handmade delights', image: surpriseImg, tag: 'Popular' },
  { id: 3, name: 'Birthday Gifts', description: 'Make their birthday truly unforgettable', image: birthdayImg, tag: '' },
  { id: 4, name: 'Anniversary Gifts', description: 'Timeless gifts for timeless love', image: anniversaryImg, tag: 'Trending' },
  { id: 5, name: 'Wedding Gifts', description: 'Elegant tokens for the most special day', image: weddingImg, tag: '' },
  { id: 6, name: 'Baby Shower Gifts', description: 'Pastel-perfect hampers for new beginnings', image: babyShowerImg, tag: 'New' },
  { id: 7, name: 'Rakhi Hampers', description: 'Celebrate the bond of love with siblings', image: lavenderImg, tag: '' },
  { id: 8, name: 'Festival Gifts', description: 'Traditional craftsmanship, modern elegance', image: festivalImg, tag: '' },
  { id: 9, name: 'Home Decor Gifts', description: 'Handmade pieces that beautify every space', image: handmadeImg, tag: '' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 24 } },
};

export default function FeaturedCategoriesGrid() {
  return (
    <section
      id="categories"
      className="relative w-full px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundColor: '#fff9f7' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-20"
        style={{ background: 'radial-gradient(ellipse, #d4bfea 0%, transparent 70%)', filter: 'blur(80px)' }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <p
            className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em]"
            style={{ fontFamily: "'Jost', sans-serif", color: '#B497D6' }}
          >
            Explore Collections
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(36px, 5vw, 58px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#2d1b4e',
            }}
          >
            Gift Categories
          </h2>
          <p
            className="mt-4 max-w-[480px] mx-auto"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: 1.6,
              color: '#8b7aa0',
            }}
          >
            Find the perfect handmade expression for every occasion and every heart.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden cursor-pointer"
              style={{
                borderRadius: '24px',
                background: 'rgba(255,255,255,0.95)',
                border: '1px solid rgba(180,151,214,0.2)',
                boxShadow: '0 4px 20px rgba(180,151,214,0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 16px 48px rgba(180,151,214,0.25)';
                e.currentTarget.style.borderColor = 'rgba(180,151,214,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(180,151,214,0.1)';
                e.currentTarget.style.borderColor = 'rgba(180,151,214,0.2)';
              }}
            >
              {/* Top gradient bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, #B497D6, #f0b8d0, #c9a84c)' }}
              />

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-108"
                  loading="lazy"
                  style={{ transition: 'transform 0.6s ease' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(253,248,245,1) 0%, rgba(253,248,245,0.3) 50%, transparent 100%)' }}
                />
                {/* Tag badge */}
                {cat.tag && (
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      background: 'linear-gradient(135deg, #B497D6, #9070c0)',
                      color: '#ffffff',
                      letterSpacing: '0.05em',
                      boxShadow: '0 2px 8px rgba(180,151,214,0.4)',
                    }}
                  >
                    {cat.tag}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="relative p-6">
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '22px',
                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: '0.01em',
                    color: '#2d1b4e',
                  }}
                >
                  {cat.name}
                </h3>
                <p
                  className="mt-2"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '14px',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#8b7aa0',
                  }}
                >
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-2 text-[14px] font-semibold transition-all duration-200 group-hover:gap-3"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      color: '#B497D6',
                      letterSpacing: '0.02em',
                    }}
                  >
                    Browse Collection
                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
