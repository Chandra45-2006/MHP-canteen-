import React from 'react';
import { View } from '../App';

interface FooterProps {
  onNavigate?: (v: View) => void;
  minimal?: boolean;
}

export default function Footer({ onNavigate, minimal = false }: FooterProps) {
  if (minimal) {
    return (
      <footer className="w-full border-t border-outline-variant/20 bg-surface-container-low py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/WhatsApp Image 2026-04-23 at 1.31.37 PM.jpeg"
              alt="MHP Canteen"
              className="w-7 h-7 object-contain rounded-md"
            />
            <span className="text-sm font-black text-on-surface">MHP Smart Canteen</span>
          </div>
          <p className="text-xs font-semibold text-outline">© 2026 MHP Smart Canteen, Vignan University. All rights reserved.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full border-t border-outline-variant/20 bg-surface-container-low mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-2 space-y-5">
          <div className="flex items-center gap-3">
            <img
              src="/WhatsApp Image 2026-04-23 at 1.31.37 PM.jpeg"
              alt="MHP Canteen"
              className="w-10 h-10 object-contain rounded-lg"
            />
            <span className="text-xl font-black text-on-surface tracking-tight">MHP Smart Canteen</span>
          </div>
          <p className="max-w-xs text-on-surface-variant text-sm font-medium leading-relaxed">
            Elevating the dining experience at Vignan University with smart ordering and fresh flavors.
          </p>
        </div>

        {/* Company */}
        <div className="space-y-5">
          <h4 className="font-bold text-on-surface">Company</h4>
          <div className="flex flex-col gap-3 text-sm font-medium text-on-surface-variant">
            <button onClick={() => onNavigate?.('about')} className="hover:text-primary transition-colors text-left">About Us</button>
            <button onClick={() => onNavigate?.('contact')} className="hover:text-primary transition-colors text-left">Contact</button>
            <button onClick={() => onNavigate?.('contact')} className="hover:text-primary transition-colors text-left">Partner with Us</button>
          </div>
        </div>

        {/* Legal */}
        <div className="space-y-5">
          <h4 className="font-bold text-on-surface">Legal</h4>
          <div className="flex flex-col gap-3 text-sm font-medium text-on-surface-variant">
            <button onClick={() => onNavigate?.('privacy')} className="hover:text-primary transition-colors text-left">Privacy Policy</button>
            <button onClick={() => onNavigate?.('terms')} className="hover:text-primary transition-colors text-left">Terms of Service</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-outline-variant/10 text-center md:text-left text-xs font-semibold text-outline">
        © 2026 MHP Smart Canteen, Vignan University. All rights reserved.
      </div>
    </footer>
  );
}
