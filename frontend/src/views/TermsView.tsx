import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FileText } from 'lucide-react';

interface TermsViewProps {
  onBack: () => void;
}

export default function TermsView({ onBack }: TermsViewProps) {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing and using the MHP Smart Canteen platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.'
    },
    {
      title: '2. Use of Service',
      content: 'MHP Smart Canteen provides an online food ordering platform for students and staff of Vignan University. You agree to use this service only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the service.'
    },
    {
      title: '3. Account Registration',
      content: 'To place orders, you must register for an account using your Vignan University credentials. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your device.'
    },
    {
      title: '4. Orders and Payment',
      content: 'All orders placed through our platform are subject to availability. Prices are displayed in Indian Rupees (INR) and are inclusive of applicable taxes. Payment must be completed at the time of ordering. We accept UPI, cash at counter, and other listed payment methods.'
    },
    {
      title: '5. Cancellation Policy',
      content: 'Orders can be cancelled within 2 minutes of placement. Once the kitchen begins preparation, cancellations are not accepted. Refunds for eligible cancellations will be processed within 3–5 business days.'
    },
    {
      title: '6. Food Allergies',
      content: 'While we take precautions to prevent cross-contamination, we cannot guarantee that any item is completely free from allergens. Please inform our staff of any allergies before ordering. MHP Canteen is not liable for allergic reactions.'
    },
    {
      title: '7. Intellectual Property',
      content: 'All content on this platform, including text, graphics, logos, and images, is the property of MHP Smart Canteen and is protected by applicable intellectual property laws.'
    },
    {
      title: '8. Limitation of Liability',
      content: 'MHP Smart Canteen shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services.'
    },
    {
      title: '9. Changes to Terms',
      content: 'We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the service constitutes acceptance of the revised terms.'
    },
    {
      title: '10. Contact',
      content: 'For questions about these Terms of Service, contact us at legal@mhpcanteen.in or visit the Main Canteen Office, Vignan University.'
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
            <FileText className="w-8 h-8" />
          </div>
          <h1 className="text-5xl font-black text-on-surface mb-3">Terms of Service</h1>
          <p className="text-on-surface-variant">Last updated: January 1, 2024</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-outline-variant/20 rounded-3xl p-10 shadow-ambient space-y-8"
        >
          <p className="text-on-surface-variant leading-relaxed">
            Please read these Terms of Service carefully before using the MHP Smart Canteen platform operated by MHP Canteen, Vignan University.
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
