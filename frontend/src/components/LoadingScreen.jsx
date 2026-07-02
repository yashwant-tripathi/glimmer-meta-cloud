import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #f5eef8 0%, #fce8f1 40%, #fdf8f5 100%)' }}
    >
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, #d4bfea 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle, #f0b8d0 0%, transparent 70%)', filter: 'blur(50px)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* Animated rings */}
      <div className="relative flex items-center justify-center mb-10">
        {[120, 90, 60].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              border: '1.5px solid rgba(180,151,214,0.4)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.25 }}
          />
        ))}

        {/* Center sparkle */}
        <motion.div
          className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full"
          style={{ background: 'linear-gradient(135deg, #B497D6, #f0b8d0)' }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span style={{ fontSize: '18px' }}>✨</span>
        </motion.div>
      </div>

      {/* Brand name */}
      <motion.h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '28px',
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '0.02em',
          background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 50%, #f0b8d0 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textAlign: 'center',
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        SS Celebration Studio
      </motion.h1>

      <motion.p
        className="mt-2 text-center"
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '14px',
          fontWeight: 400,
          color: '#8b7aa0',
          letterSpacing: '0.05em',
        }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        Handmade with Love & Creativity ❤️
      </motion.p>

      {/* Progress bar */}
      <div
        className="mt-10 relative overflow-hidden"
        style={{
          width: 200,
          height: 3,
          borderRadius: 100,
          background: 'rgba(180,151,214,0.2)',
        }}
      >
        <motion.div
          className="absolute top-0 left-0 h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #B497D6, #f0b8d0, #c9a84c)' }}
          initial={{ width: '0%' }}
          animate={{ width: ['0%', '40%', '70%', '100%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}
