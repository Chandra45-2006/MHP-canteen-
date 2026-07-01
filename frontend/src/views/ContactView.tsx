import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from 'lucide-react';

interface ContactViewProps {
  onBack: () => void;
}

export default function ContactView({ onBack }: ContactViewProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 glass-effect border-b border-outline-variant/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <img src="/favicon.png" alt="MHP Canteen" className="w-8 h-8 object-contain" />
            <span className="text-2xl font-black tracking-tight text-primary">MHP Smart Canteen</span>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-outline hover:text-primary transition-all group font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Menu
          </button>
        </div>
      </header>

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest rounded-full mb-4">Get In Touch</span>
          <h1 className="text-5xl font-black text-on-surface mb-4">Contact Us</h1>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
            Have a question, feedback, or need help with your order? We're here for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {[
              {
                icon: <Phone className="w-6 h-6" />,
                title: 'Phone',
                lines: ['+91 99999 88888', '+91 88888 77777'],
                sub: 'Mon–Sat, 8am–8pm'
              },
              {
                icon: <Mail className="w-6 h-6" />,
                title: 'Email',
                lines: ['support@mhpcanteen.in', 'orders@mhpcanteen.in'],
                sub: 'We reply within 2 hours'
              },
              {
                icon: <MapPin className="w-6 h-6" />,
                title: 'Location',
                lines: ['Main Canteen Block', 'Vignan University, Vadlamudi'],
                sub: 'Guntur, Andhra Pradesh'
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: 'Working Hours',
                lines: ['Mon – Fri: 7:30am – 9pm', 'Sat – Sun: 8am – 6pm'],
                sub: 'Closed on public holidays'
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-outline-variant/20 rounded-2xl p-6 shadow-ambient flex gap-4 items-start"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  {card.icon}
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-outline mb-1">{card.title}</p>
                  {card.lines.map((l, j) => (
                    <p key={j} className="font-bold text-on-surface text-sm">{l}</p>
                  ))}
                  <p className="text-xs text-on-surface-variant mt-1">{card.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white border border-outline-variant/20 rounded-3xl p-10 shadow-ambient"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-on-surface">Message Sent!</h2>
                  <p className="text-on-surface-variant max-w-sm">
                    Thanks for reaching out. Our team will get back to you within 2 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-8">
                    <MessageSquare className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold text-on-surface">Send a Message</h2>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-on-surface">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-on-surface">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-on-surface">Subject</label>
                      <input
                        type="text"
                        required
                        placeholder="How can we help?"
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-on-surface">Message</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Write your message here..."
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-float hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-lg"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 rounded-3xl overflow-hidden border border-outline-variant/20 shadow-ambient h-64 bg-surface-container-low flex items-center justify-center"
        >
          <div className="text-center space-y-2">
            <MapPin className="w-10 h-10 text-primary mx-auto" />
            <p className="font-bold text-on-surface">Vignan University, Vadlamudi, Guntur</p>
            <p className="text-sm text-on-surface-variant">Andhra Pradesh – 522213</p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant/20 bg-surface-container-low py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto text-center text-xs font-bold text-outline">
          © 2024 MHP Smart Canteen Vignan University. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
