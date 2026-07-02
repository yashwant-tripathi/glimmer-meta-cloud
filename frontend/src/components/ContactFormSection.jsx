import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle, Loader2, MessageCircle, Clock } from 'lucide-react';

const PHONE = '+918200011921';
const WA_MSG = encodeURIComponent("Hi! I'd like to place an order or enquire about your handmade gifts 🎁");

const inputStyle = {
  backgroundColor: 'rgba(255,255,255,0.9)',
  color: '#2d1b4e',
  borderRadius: '12px',
  padding: '12px 16px',
  border: '1.5px solid rgba(180,151,214,0.3)',
  fontFamily: "'Jost', sans-serif",
  fontSize: '15px',
  lineHeight: 1.4,
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  width: '100%',
};

export default function ContactFormSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', phone: '', occasion: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.email.trim()) {
      next.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email';
    }
    if (!form.message.trim()) next.message = 'Please enter a message';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => { const c = { ...prev }; delete c[name]; return c; });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', phone: '', occasion: '', message: '' });
    }, 1500);
  };

  const contactItems = [
    { icon: Phone, label: 'Call Now', value: '+91 8200011921', href: `tel:${PHONE}`, color: '#B497D6' },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us instantly', href: `https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`, color: '#22c55e', external: true },
    { icon: Mail, label: 'Email', value: 'hello@sscelebrationstudio.com', href: 'mailto:hello@sscelebrationstudio.com', color: '#B497D6' },
    { icon: Clock, label: 'Business Hours', value: 'Monday – Sunday, All Day', href: null, color: '#c9a84c' },
    { icon: MapPin, label: 'Location', value: 'India (Pan-India Delivery)', href: null, color: '#f0b8d0' },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative w-full px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundColor: '#fff9f7' }}
    >
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] opacity-20"
        style={{ background: 'radial-gradient(circle, #d4bfea 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[300px] h-[300px] opacity-15"
        style={{ background: 'radial-gradient(circle, #f0b8d0 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <p
            className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em]"
            style={{ fontFamily: "'Jost', sans-serif", color: '#B497D6' }}
          >
            Get in Touch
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
            Let's Celebrate Together
          </h2>
          <p
            className="mt-4 max-w-[480px] mx-auto"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: '16px', lineHeight: 1.6, color: '#8b7aa0' }}
          >
            Have a custom request? We'd love to create something beautiful just for you.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="flex items-center gap-4 rounded-2xl p-5 transition-all"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,238,248,0.85) 100%)',
                    border: '1px solid rgba(180,151,214,0.2)',
                    boxShadow: '0 4px 16px rgba(180,151,214,0.08)',
                  }}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                      style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="mt-0.5 text-[15px] font-medium"
                      style={{ fontFamily: "'Jost', sans-serif", color: '#2d1b4e' }}
                    >
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
              return item.href ? (
                <a key={idx} href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}>
                  {content}
                </a>
              ) : (
                <div key={idx}>{content}</div>
              );
            })}

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden mt-2"
              style={{
                height: '140px',
                background: 'linear-gradient(135deg, rgba(180,151,214,0.15) 0%, rgba(240,184,208,0.1) 100%)',
                border: '1px solid rgba(180,151,214,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div className="text-center">
                <MapPin size={28} style={{ color: '#B497D6', margin: '0 auto 8px' }} />
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: '#8b7aa0' }}>
                  Pan-India Delivery Available
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-3 rounded-[28px] p-7 md:p-10"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(245,238,248,0.9) 100%)',
              border: '1px solid rgba(180,151,214,0.25)',
              boxShadow: '0 8px 40px rgba(180,151,214,0.12)',
            }}
          >
            {/* Gold top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-[28px]"
              style={{ background: 'linear-gradient(90deg, #B497D6, #f0b8d0, #c9a84c)' }}
            />

            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                    style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={inputStyle}
                    className="placeholder-[#b0a0c0]"
                    onFocus={(e) => { e.target.style.borderColor = '#B497D6'; e.target.style.boxShadow = '0 0 0 3px rgba(180,151,214,0.15)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(180,151,214,0.3)'; e.target.style.boxShadow = 'none'; }}
                  />
                  {errors.name && <span className="text-xs" style={{ color: '#e07aaa' }}>{errors.name}</span>}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone"
                    className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                    style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    style={inputStyle}
                    className="placeholder-[#b0a0c0]"
                    onFocus={(e) => { e.target.style.borderColor = '#B497D6'; e.target.style.boxShadow = '0 0 0 3px rgba(180,151,214,0.15)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(180,151,214,0.3)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                    style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    style={inputStyle}
                    className="placeholder-[#b0a0c0]"
                    onFocus={(e) => { e.target.style.borderColor = '#B497D6'; e.target.style.boxShadow = '0 0 0 3px rgba(180,151,214,0.15)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(180,151,214,0.3)'; e.target.style.boxShadow = 'none'; }}
                  />
                  {errors.email && <span className="text-xs" style={{ color: '#e07aaa' }}>{errors.email}</span>}
                </div>

                {/* Occasion */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="occasion"
                    className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                    style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
                  >
                    Occasion
                  </label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={form.occasion}
                    onChange={handleChange}
                    style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                    onFocus={(e) => { e.target.style.borderColor = '#B497D6'; e.target.style.boxShadow = '0 0 0 3px rgba(180,151,214,0.15)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(180,151,214,0.3)'; e.target.style.boxShadow = 'none'; }}
                  >
                    <option value="">Select occasion</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="wedding">Wedding</option>
                    <option value="baby-shower">Baby Shower</option>
                    <option value="festival">Festival</option>
                    <option value="corporate">Corporate Gifting</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                  style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your occasion, preferences, and budget..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '110px' }}
                  className="placeholder-[#b0a0c0]"
                  onFocus={(e) => { e.target.style.borderColor = '#B497D6'; e.target.style.boxShadow = '0 0 0 3px rgba(180,151,214,0.15)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(180,151,214,0.3)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.message && <span className="text-xs" style={{ color: '#e07aaa' }}>{errors.message}</span>}
              </div>

              {/* Status */}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-sm" style={{ color: '#22c55e' }}>
                  <CheckCircle size={16} />
                  Thank you! We'll get back to you soon. 🎁
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[14px] font-semibold transition-all"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 100%)',
                    color: '#ffffff',
                    boxShadow: '0 4px 16px rgba(180,151,214,0.4)',
                    letterSpacing: '0.03em',
                    opacity: status === 'loading' ? 0.75 : 1,
                  }}
                >
                  {status === 'loading' ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={15} /> Submit</>
                  )}
                </motion.button>

                <a
                  href={`https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[14px] font-semibold transition-all"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    background: 'rgba(34,197,94,0.1)',
                    color: '#16a34a',
                    border: '1.5px solid rgba(34,197,94,0.3)',
                    letterSpacing: '0.03em',
                  }}
                >
                  <MessageCircle size={15} />
                  WhatsApp Now
                </a>

                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[14px] font-semibold transition-all"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    background: 'rgba(180,151,214,0.1)',
                    color: '#2d1b4e',
                    border: '1.5px solid rgba(180,151,214,0.3)',
                    letterSpacing: '0.03em',
                  }}
                >
                  <Phone size={15} style={{ color: '#B497D6' }} />
                  Call Now
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
