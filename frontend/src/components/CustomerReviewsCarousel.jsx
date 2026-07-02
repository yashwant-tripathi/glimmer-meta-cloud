import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Bride-to-be',
    rating: 5,
    text: 'Beautiful handmade gifts with amazing quality. The wedding hampers were absolutely stunning — every guest was in awe. Highly recommended!',
    avatar: 'P',
  },
  {
    id: 2,
    name: 'Ananya Gupta',
    role: 'Event Planner',
    rating: 5,
    text: 'The surprise hamper exceeded our expectations. The attention to detail is unmatched. SS Celebration Studio truly puts love into every gift.',
    avatar: 'A',
  },
  {
    id: 3,
    name: 'Meera Patel',
    role: 'New Mom',
    rating: 5,
    text: 'Excellent craftsmanship and timely delivery. The baby shower hamper was beyond my expectations — soft pastels, delicate handmade crafts, pure magic!',
    avatar: 'M',
  },
  {
    id: 4,
    name: 'Ritu Verma',
    role: 'Anniversary Celebration',
    rating: 5,
    text: 'Ordered a luxury gift box for our 10th anniversary. The craftsmanship is exquisite — from the ribbon work to the curated items inside. Felt like unwrapping pure love.',
    avatar: 'R',
  },
  {
    id: 5,
    name: 'Sneha Kapoor',
    role: 'Festival Gifting',
    rating: 5,
    text: 'The Diwali hampers were a hit with my family! Traditional yet modern, with beautiful handmade elements. The packaging alone is a work of art.',
    avatar: 'S',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          style={{ color: i < rating ? '#c9a84c' : '#e8d5f0', fill: i < rating ? '#c9a84c' : 'transparent' }}
        />
      ))}
    </div>
  );
}

export default function CustomerReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const intervalRef = useRef(null);
  const total = REVIEWS.length;

  const goTo = (i, dir) => {
    setDirection(dir);
    setIndex((i + total) % total);
  };
  const next = () => goTo(index + 1, 1);
  const prev = () => goTo(index - 1, -1);

  useEffect(() => {
    intervalRef.current = setInterval(next, 6000);
    return () => clearInterval(intervalRef.current);
  }, [index]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 280 : -280, opacity: 0, scale: 0.97 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir) => ({ x: dir > 0 ? -280 : 280, opacity: 0, scale: 0.97 }),
  };

  const current = REVIEWS[index];

  return (
    <section
      id="reviews"
      className="relative w-full px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundColor: '#fff9f7' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] opacity-20"
        style={{ background: 'radial-gradient(circle, #d4bfea 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[300px] h-[300px] opacity-15"
        style={{ background: 'radial-gradient(circle, #e8d5a3 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="mx-auto max-w-[900px] relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p
            className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em]"
            style={{ fontFamily: "'Jost', sans-serif", color: '#B497D6' }}
          >
            Testimonials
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
            Loved by Our Customers
          </h2>
          <p
            className="mt-4 max-w-[420px] mx-auto"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px', lineHeight: 1.6, color: '#8b7aa0' }}
          >
            Real stories from real celebrations — happiness delivered, memories created.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative"
        >
          <div
            className="relative overflow-hidden px-8 py-12 md:px-16 md:py-14"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,238,248,0.85) 100%)',
              borderRadius: '28px',
              border: '1px solid rgba(180,151,214,0.25)',
              boxShadow: '0 8px 40px rgba(180,151,214,0.15)',
            }}
          >
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-15">
              <Quote size={64} style={{ color: '#B497D6' }} />
            </div>

            {/* Gold top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-[28px]"
              style={{ background: 'linear-gradient(90deg, #B497D6, #f0b8d0, #c9a84c, #f0b8d0, #B497D6)' }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current?.id ?? index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                className="flex flex-col items-center text-center"
              >
                {/* Avatar */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold border-2 mb-5"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    background: 'linear-gradient(135deg, #d4bfea, #B497D6)',
                    color: '#ffffff',
                    borderColor: 'rgba(180,151,214,0.4)',
                    boxShadow: '0 4px 16px rgba(180,151,214,0.3)',
                  }}
                >
                  {current?.avatar ?? current?.name?.charAt(0) ?? '?'}
                </div>

                {/* Stars */}
                <div className="mb-6">
                  <StarRating rating={current?.rating ?? 5} />
                </div>

                {/* Review text */}
                <blockquote
                  className="max-w-2xl mb-8"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(18px, 3vw, 24px)',
                    fontWeight: 500,
                    lineHeight: 1.5,
                    color: '#2d1b4e',
                    fontStyle: 'italic',
                    letterSpacing: '0.01em',
                  }}
                >
                  "{current?.text ?? ''}"
                </blockquote>

                {/* Name + role */}
                <div>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#2d1b4e',
                      letterSpacing: '0.03em',
                    }}
                  >
                    {current?.name ?? 'Guest'}
                  </p>
                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '13px',
                      color: '#B497D6',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {current?.role ?? ''}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-95"
              style={{
                background: 'rgba(255,255,255,0.9)',
                borderColor: 'rgba(180,151,214,0.3)',
                color: '#2d1b4e',
                boxShadow: '0 2px 8px rgba(180,151,214,0.15)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#B497D6'; e.currentTarget.style.background = 'rgba(180,151,214,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(180,151,214,0.3)'; e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; }}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  aria-label={`Go to review ${i + 1}`}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === index ? 28 : 8,
                    height: 8,
                    background: i === index
                      ? 'linear-gradient(90deg, #B497D6, #f0b8d0)'
                      : 'rgba(180,151,214,0.25)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next review"
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-95"
              style={{
                background: 'rgba(255,255,255,0.9)',
                borderColor: 'rgba(180,151,214,0.3)',
                color: '#2d1b4e',
                boxShadow: '0 2px 8px rgba(180,151,214,0.15)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#B497D6'; e.currentTarget.style.background = 'rgba(180,151,214,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(180,151,214,0.3)'; e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Overall rating strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-8 rounded-2xl px-8 py-6"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,238,248,0.85) 100%)',
            border: '1px solid rgba(180,151,214,0.2)',
            boxShadow: '0 4px 20px rgba(180,151,214,0.1)',
          }}
        >
          {[
            { value: '4.9/5', label: 'Average Rating' },
            { value: '500+', label: 'Happy Customers' },
            { value: '100%', label: 'Positive Reviews' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '28px',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #c9a84c 0%, #e8d5a3 50%, #c9a84c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#8b7aa0',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
