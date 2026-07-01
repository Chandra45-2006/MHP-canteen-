import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield } from 'lucide-react';

interface PrivacyViewProps {
  onBack: () => void;
}

export default function PrivacyView({ onBack }: PrivacyViewProps) {
  const sections = [
    {
      title: '1. Information We Collect',
      content: 'We collect information you provide directly to us, such as your name, email address, phone number, and payment information when you create an account or place an order. We also collect usage data including order history, preferences, and device information.'
    },
    {
      title: '2. How We Use Your Information',
      content: 'We use the information we collect to process your orders, send order confirmations and updates, improve our services, personalize your experience, and communicate with you about promotions and new menu items (with your consent).'
    },
    {
      title: '3. Information Sharing',
      content: 'We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our platform, conducting our business, or servicing you, as long as those parties agree to keep this information confidential.'
    },
    {
      title: '4. Data Security',
      content: 'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment transactions are encrypted using SSL technology.'
    },
    {
      title: '5. Cookies',
      content: 'We use cookies and similar tracking technologies to track activity on our platform and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
    },
    {
      title: '6. Your Rights',
      content: 'You have the right to access, update, or delete your personal information at any time. You may also opt out of receiving promotional communications from us by following the unsubscribe instructions in those messages.'
    },
    {
      title: '7. Contact Us',
      content: 'If you have any questions about this Privacy Policy, please contact us at privacy@mhpcanteen.in or call +91 99999 88888.'
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      <header className="fixed top-0 w-full z-50 glass-effect border-b border-outline-variant/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="MHP Canteen" className="w-8 h-8 object-contain" />
            <span className="text-2xl font-black tracking-tight text-primary">MHP Smart Canteen</span>
          </div>
          <button onClick={onBack} className="flex items-center gap-2 text-outline hover:text-primary transition-all group font-bold text-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Menu
          </button>
        </div>
      </header>

      <main className="pt-24 pb-20 px-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-5xl font-black text-on-surface mb-3">Privacy Policy</h1>
          <p className="text-on-surface-variant">Last updated: January 1, 2024</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-outline-variant/20 rounded-3xl p-10 shadow-ambient space-y-8"
        >
          <p className="text-on-surface-variant leading-relaxed">
            At MHP Smart Canteen, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
          </p>

          {sections.map((section, i) => (
            <div key={i} className="space-y-3 pt-6 border-t border-outline-variant/10">
              <h2 className="text-xl font-bold text-on-surface">{section.title}</h2>
              <p className="text-on-surface-variant leading-relaxed">{section.content}</p>
            </div>
          ))}
        </motion.div>
      </main>

      <footer className="w-full border-t border-outline-variant/20 bg-surface-container-low py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-xs font-bold text-outline">
          © 2024 MHP Smart Canteen Vignan University. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
