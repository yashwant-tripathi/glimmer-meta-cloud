import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Phone, Star } from 'lucide-react';

import anniversaryGift from '../assets/anniversary_gift_box_luxury.jpg';
import babyShowerGift from '../assets/baby_shower_gift_hamper_pastel.jpg';
import birthdayGift from '../assets/birthday_gift_hamper_elegant.jpg';
import festivalGift from '../assets/festival_gift_hamper_indian.jpg';
import handmadeCrafts from '../assets/handmade_crafts_gifts_studio.jpg';
import handmadeHamper from '../assets/handmade_gift_hamper_luxury_elegant.jpg';
import surpriseBox from '../assets/handmade_surprise_box_flowers.jpg';
import luxuryHamper from '../assets/luxury_gift_hamper_pink_ribbon.jpg';
import purpleLavender from '../assets/purple_lavender_gift_box_handmade.jpg';
import weddingGift from '../assets/wedding_gift_box_elegant_white.jpg';

const PHONE = '918200011921';

const PRODUCTS = [
  { id: 1, name: 'Pink Ribbon Luxury Hamper', image: luxuryHamper, category: 'Luxury', description: 'A lavish hamper wrapped in silk pink ribbon, filled with artisanal treats and handmade chocolates.', price: 2499, rating: 5 },
  { id: 2, name: 'Lavender Dreams Gift Box', image: purpleLavender, category: 'Signature', description: 'Handmade lavender-infused gifts, calming scents and elegant purple packaging.', price: 1899, rating: 5 },
  { id: 3, name: 'Floral Surprise Box', image: surpriseBox, category: 'Surprise', description: 'Fresh blooms meet handmade chocolates in this dreamy, romantic surprise box.', price: 2199, rating: 5 },
  { id: 4, name: 'Anniversary Luxury Box', image: anniversaryGift, category: 'Anniversary', description: 'Handcrafted with love for your special milestone. Golden accents and premium packaging.', price: 2799, rating: 5 },
  { id: 5, name: 'Baby Shower Pastel Hamper', image: babyShowerGift, category: 'Baby Shower', description: 'Soft pastels and delicate handmade crafts for the new arrival. A truly special gift.', price: 1799, rating: 5 },
  { id: 6, name: 'Elegant Birthday Hamper', image: birthdayGift, category: 'Birthday', description: 'A curated collection of artisan treats, handmade cards, and birthday surprises.', price: 1999, rating: 4 },
  { id: 7, name: 'Festival Indian Hamper', image: festivalGift, category: 'Festival', description: 'Rich colors and traditional craftsmanship combined in a festive celebration hamper.', price: 2299, rating: 5 },
  { id: 8, name: 'Wedding White Elegant Box', image: weddingGift, category: 'Wedding', description: 'Pure elegance for the most beautiful day. White and gold luxury wedding hamper.', price: 3499, rating: 5 },
  { id: 9, name: 'Handmade Studio Craft Box', image: handmadeCrafts, category: 'Crafts', description: 'A delightful mix of handmade treasures directly from our studio.', price: 1599, rating: 4 },
  { id: 10, name: 'Luxury Handmade Hamper', image: handmadeHamper, category: 'Premium', description: 'Our signature luxury hamper with premium materials and exquisite presentation.', price: 3299, rating: 5 },
];

function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

function buildWALink(name, price) {
  const text = encodeURIComponent(`Hi! I'm interested in ordering "${name}" (${formatPrice(price)}). Can you share more details? 🎁`);
  return `https://wa.me/${PHONE}?text=${text}`;
}

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          style={{ color: i < rating ? '#c9a84c' : '#e8d5f0', fill: i < rating ? '#c9a84c' : 'transparent' }}
        />
      ))}
    </div>
  );
}

function ProductDetailModal({ product, onClose }) {
  if (!product) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{ backgroundColor: 'rgba(45,27,78,0.5)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative w-full max-w-lg overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #fdf8f5 100%)',
            borderRadius: '28px',
            border: '1px solid rgba(180,151,214,0.3)',
            boxShadow: '0 32px 80px rgba(45,27,78,0.25)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full transition-all"
            style={{ background: 'rgba(180,151,214,0.15)', color: '#2d1b4e' }}
          >
            <X size={16} />
          </button>

          {/* Image */}
          <div className="relative h-64 overflow-hidden rounded-t-[28px]">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(253,248,245,0.8) 0%, transparent 60%)' }} />
            <div
              className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: 'linear-gradient(135deg, #B497D6, #9070c0)',
                color: '#ffffff',
                letterSpacing: '0.05em',
              }}
            >
              {product.category}
            </div>
          </div>

          {/* Content */}
          <div className="p-7">
            <StarRating rating={product.rating} />
            <h3
              className="mt-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#2d1b4e',
                letterSpacing: '0.01em',
              }}
            >
              {product.name}
            </h3>
            <p
              className="mt-3"
              style={{ fontFamily: "'Jost', sans-serif", fontSize: '15px', lineHeight: 1.6, color: '#8b7aa0' }}
            >
              {product.description}
            </p>
            <div className="mt-5 flex items-center justify-between">
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#B497D6', letterSpacing: '0.05em' }}>Starting from</p>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '32px',
                    fontWeight: 700,
                    color: '#2d1b4e',
                    lineHeight: 1,
                    background: 'linear-gradient(135deg, #c9a84c 0%, #e8d5a3 50%, #c9a84c 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {formatPrice(product.price)}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={buildWALink(product.name, product.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all active:scale-95"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    background: 'linear-gradient(135deg, #B497D6, #9070c0)',
                    color: '#ffffff',
                    boxShadow: '0 4px 16px rgba(180,151,214,0.4)',
                  }}
                >
                  <MessageCircle size={14} />
                  Order on WhatsApp
                </a>
                <a
                  href="tel:+918200011921"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    background: 'rgba(180,151,214,0.12)',
                    color: '#2d1b4e',
                    border: '1px solid rgba(180,151,214,0.3)',
                  }}
                >
                  <Phone size={14} style={{ color: '#B497D6' }} />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 24 } },
};

export default function FeaturedProductsGrid() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section
      id="products"
      className="relative w-full px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundColor: '#fdf8f5' }}
    >
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-15"
        style={{ background: 'radial-gradient(circle, #f0b8d0 0%, transparent 70%)', filter: 'blur(80px)' }}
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
            Our Collection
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
            Featured Products
          </h2>
          <p
            className="mt-4 max-w-[480px] mx-auto"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px', lineHeight: 1.6, color: '#8b7aa0' }}
          >
            Each piece is lovingly handmade — ready to be gifted or treasured forever.
          </p>
        </motion.div>

        {/* Product grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group flex flex-col overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.95)',
                borderRadius: '24px',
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
              onClick={() => setSelectedProduct(product)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[24px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-108"
                  loading="lazy"
                  style={{ transition: 'transform 0.6s ease' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(253,248,245,0.7) 0%, transparent 60%)' }}
                />
                {/* Category badge */}
                <div
                  className="absolute left-3 top-3 px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(180,151,214,0.3)',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#B497D6',
                    letterSpacing: '0.05em',
                  }}
                >
                  {product.category}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <StarRating rating={product.rating} />
                <h3
                  className="mt-2 mb-1"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '20px',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    letterSpacing: '0.01em',
                    color: '#2d1b4e',
                  }}
                >
                  {product.name}
                </h3>
                <p
                  className="mb-4 line-clamp-2"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '13px',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#8b7aa0',
                  }}
                >
                  {product.description}
                </p>

                <div className="mt-auto">
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', color: '#B497D6', letterSpacing: '0.05em' }}>
                    Starting from
                  </p>
                  <div className="flex items-center justify-between mt-1 gap-2">
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '24px',
                        fontWeight: 700,
                        lineHeight: 1.0,
                        background: 'linear-gradient(135deg, #c9a84c 0%, #e8d5a3 50%, #c9a84c 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {formatPrice(product.price)}
                    </span>

                    <a
                      href={buildWALink(product.name, product.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 transition-all duration-300 active:scale-95"
                      style={{
                        background: 'linear-gradient(135deg, #B497D6, #9070c0)',
                        color: '#ffffff',
                        borderRadius: '100px',
                        fontFamily: "'Jost', sans-serif",
                        fontSize: '13px',
                        fontWeight: 600,
                        letterSpacing: '0.02em',
                        boxShadow: '0 4px 12px rgba(180,151,214,0.35)',
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MessageCircle size={13} strokeWidth={2} />
                      Order
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <a
            href={`https://wa.me/${PHONE}?text=${encodeURIComponent("Hi! I'd like to browse your full collection of handmade gifts 🎁")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold transition-all duration-300 active:scale-95"
            style={{
              fontFamily: "'Jost', sans-serif",
              background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 100%)',
              color: '#ffffff',
              boxShadow: '0 6px 24px rgba(180,151,214,0.4)',
              letterSpacing: '0.03em',
            }}
          >
            <MessageCircle size={16} />
            View All Products on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Product detail modal */}
      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </section>
  );
}
