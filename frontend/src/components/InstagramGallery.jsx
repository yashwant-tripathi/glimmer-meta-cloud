import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, ExternalLink, Camera } from 'lucide-react';

import img1 from '../assets/anniversary_gift_box_luxury.jpg';
import img2 from '../assets/baby_shower_gift_hamper_pastel.jpg';
import img3 from '../assets/birthday_gift_hamper_elegant.jpg';
import img4 from '../assets/festival_gift_hamper_indian.jpg';
import img5 from '../assets/handmade_crafts_gifts_studio.jpg';
import img6 from '../assets/handmade_gift_hamper_luxury_elegant.jpg';
import img7 from '../assets/handmade_surprise_box_flowers.jpg';
import img8 from '../assets/luxury_gift_hamper_pink_ribbon.jpg';
import img9 from '../assets/purple_lavender_gift_box_handmade.jpg';

const GALLERY = [
  { id: 1, src: img1, caption: 'Anniversary luxury box — crafted with love 💕', likes: 124 },
  { id: 2, src: img2, caption: 'Pastel baby-shower hamper 🎀', likes: 98 },
  { id: 3, src: img3, caption: 'Elegant birthday surprise 🎂', likes: 156 },
  { id: 4, src: img4, caption: 'Festival vibes, handmade with tradition ✨', likes: 210 },
  { id: 5, src: img5, caption: 'Behind the scenes at our studio 🎨', likes: 87 },
  { id: 6, src: img6, caption: 'Luxury hamper, ready to delight 🌸', likes: 143 },
  { id: 7, src: img7, caption: 'Floral surprise box — pure joy 🌺', likes: 178 },
  { id: 8, src: img8, caption: 'Pink ribbon elegance 🎁', likes: 132 },
  { id: 9, src: img9, caption: 'Lavender dreams in a box 💜', likes: 165 },
];

function GalleryCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden cursor-pointer"
      style={{
        borderRadius: '20px',
        background: 'rgba(255,255,255,0.9)',
        border: '1px solid rgba(180,151,214,0.2)',
        boxShadow: '0 4px 16px rgba(180,151,214,0.1)',
      }}
    >
      <div className="relative aspect-square overflow-hidden rounded-[20px]">
        <motion.img
          src={item.src}
          alt={item.caption}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          loading="lazy"
        />
        <motion.div
          className="absolute inset-0 flex flex-col justify-end p-4"
          style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(45,27,78,0.7) 100%)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <p
            className="text-sm font-medium line-clamp-2"
            style={{ fontFamily: "'Jost', sans-serif", color: '#ffffff', lineHeight: 1.4 }}
          >
            {item.caption}
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span
              className="inline-flex items-center gap-1 text-xs"
              style={{ fontFamily: "'Jost', sans-serif", color: 'rgba(255,255,255,0.8)' }}
            >
              <Heart size={12} style={{ fill: '#f0b8d0', color: '#f0b8d0' }} />
              {item.likes}
            </span>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: 'linear-gradient(90deg, #B497D6, #f0b8d0, #c9a84c)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}

export default function InstagramGallery() {
  return (
    <section
      id="gallery"
      className="relative w-full px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundColor: '#fdf8f5' }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-15"
        style={{ background: 'radial-gradient(ellipse, #d4bfea 0%, transparent 70%)', filter: 'blur(80px)' }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p
              className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em]"
              style={{ fontFamily: "'Jost', sans-serif", color: '#B497D6' }}
            >
              @sscelebrationstudio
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
              Our Gallery
            </h2>
            <p
              className="mt-3 max-w-md"
              style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px', lineHeight: 1.6, color: '#8b7aa0' }}
            >
              A glimpse into the handmade magic — real creations, real celebrations, real joy.
            </p>
          </motion.div>

          <motion.a
            href="https://instagram.com/sscelebrationstudio"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold whitespace-nowrap transition-all"
            style={{
              fontFamily: "'Jost', sans-serif",
              background: 'linear-gradient(135deg, #B497D6, #9070c0)',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(180,151,214,0.35)',
            }}
          >
            <Camera size={16} />
            Follow on Instagram
            <ExternalLink size={13} />
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {GALLERY.map((item, idx) => (
            <GalleryCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl px-7 py-5"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,238,248,0.85) 100%)',
            border: '1px solid rgba(180,151,214,0.2)',
            boxShadow: '0 4px 20px rgba(180,151,214,0.1)',
          }}
        >
          <div className="flex items-center gap-4">
            <div
              className="flex items-center justify-center rounded-full w-11 h-11"
              style={{ background: 'linear-gradient(135deg, #B497D6, #f0b8d0)' }}
            >
              <Camera size={18} color="#ffffff" />
            </div>
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '15px', fontWeight: 600, color: '#2d1b4e' }}>
                Want to see more beautiful creations?
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: '#8b7aa0' }}>
                Follow @sscelebrationstudio for daily inspiration & behind-the-scenes.
              </p>
            </div>
          </div>

          <motion.a
            href="https://instagram.com/sscelebrationstudio"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold whitespace-nowrap"
            style={{
              fontFamily: "'Jost', sans-serif",
              background: 'linear-gradient(135deg, #B497D6, #9070c0)',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(180,151,214,0.35)',
            }}
          >
            Open Instagram
            <ExternalLink size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
