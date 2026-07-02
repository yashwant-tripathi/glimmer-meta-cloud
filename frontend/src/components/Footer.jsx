import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Heart, Camera, MessageCircle } from 'lucide-react';

const footerLinks = [
  { label: 'Home', anchor: '#home' },
  { label: 'Categories', anchor: '#categories' },
  { label: 'Products', anchor: '#products' },
  { label: 'Reviews', anchor: '#reviews' },
  { label: 'Gallery', anchor: '#gallery' },
  { label: 'Contact', anchor: '#contact' },
];

const PHONE = '+918200011921';
const WA_MSG = encodeURIComponent("Hi! I'd like to enquire about your handmade gifts 🎁");

function handleAnchor(e, anchor) {
  e.preventDefault();
  const el = document.querySelector(anchor);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer
      className="relative w-full"
      style={{
        background: 'linear-gradient(180deg, #f5eef8 0%, #2d1b4e 100%)',
        borderTop: '1px solid rgba(180,151,214,0.25)',
      }}
    >
      {/* Top wave decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #B497D6, #f0b8d0, #c9a84c, #f0b8d0, #B497D6)' }}
      />

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        {/* Top row */}
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-sm"
          >
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '28px',
                fontWeight: 700,
                letterSpacing: '0.02em',
                lineHeight: 1.15,
                background: 'linear-gradient(135deg, #B497D6 0%, #f0b8d0 50%, #c9a84c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              SS Celebration Studio
            </h3>
            <p
              className="mt-3"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '14px',
                fontWeight: 400,
                lineHeight: 1.6,
                color: 'rgba(180,151,214,0.8)',
              }}
            >
              Handmade with Love & Creativity ❤️
              <br />
              Creating beautiful gift moments for every special occasion.
            </p>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com/sscelebrationstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all"
                style={{ background: 'rgba(180,151,214,0.2)', color: '#d4bfea' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(180,151,214,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(180,151,214,0.2)'; }}
              >
                <Camera size={16} />
              </a>
              <a
                href={`https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all"
                style={{ background: 'rgba(34,197,94,0.2)', color: '#86efac' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.2)'; }}
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={`tel:${PHONE}`}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all"
                style={{ background: 'rgba(201,168,76,0.2)', color: '#e8d5a3' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(201,168,76,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(201,168,76,0.2)'; }}
              >
                <Phone size={16} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4
              className="mb-5"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#B497D6',
              }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.anchor}
                    onClick={(e) => handleAnchor(e, link.anchor)}
                    className="text-[14px] font-medium transition-colors duration-200"
                    style={{ fontFamily: "'Jost', sans-serif", color: 'rgba(180,151,214,0.7)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#d4bfea')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(180,151,214,0.7)')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4
              className="mb-5"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#B497D6',
              }}
            >
              Contact
            </h4>
            <ul className="flex flex-col gap-3.5">
              <li className="flex items-center gap-3">
                <Phone size={14} style={{ color: '#B497D6', flexShrink: 0 }} />
                <a
                  href={`tel:${PHONE}`}
                  className="text-[14px] font-medium transition-colors"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'rgba(180,151,214,0.7)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#d4bfea')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(180,151,214,0.7)')}
                >
                  +91 8200011921
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={14} style={{ color: '#22c55e', flexShrink: 0 }} />
                <a
                  href={`https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] font-medium transition-colors"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'rgba(180,151,214,0.7)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#86efac')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(180,151,214,0.7)')}
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} style={{ color: '#B497D6', flexShrink: 0 }} />
                <a
                  href="mailto:hello@sscelebrationstudio.com"
                  className="text-[14px] font-medium transition-colors"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'rgba(180,151,214,0.7)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#d4bfea')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(180,151,214,0.7)')}
                >
                  hello@sscelebrationstudio.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} style={{ color: '#B497D6', flexShrink: 0, marginTop: '2px' }} />
                <span
                  className="text-[14px] font-medium"
                  style={{ fontFamily: "'Jost', sans-serif", color: 'rgba(180,151,214,0.7)' }}
                >
                  India (Pan-India Delivery)
                  <br />
                  <span style={{ fontSize: '12px', color: 'rgba(180,151,214,0.5)' }}>Mon – Sun, All Day</span>
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-12 w-full" style={{ height: '1px', background: 'rgba(180,151,214,0.2)' }} />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center justify-between gap-4 md:flex-row"
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '13px',
              fontWeight: 400,
              color: 'rgba(180,151,214,0.5)',
            }}
          >
            © {new Date().getFullYear()} SS Celebration Studio. All rights reserved.
          </p>
          <p
            className="flex items-center gap-1.5"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '13px',
              color: 'rgba(180,151,214,0.5)',
            }}
          >
            Made with <Heart size={13} style={{ color: '#f0b8d0', fill: '#f0b8d0' }} /> in India
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
