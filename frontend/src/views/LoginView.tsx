import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Lock, Mail, Eye, EyeOff, Phone, ShieldCheck, AlertCircle, Loader } from 'lucide-react';
import { authApi, authStore, AuthUser } from '../api/client';

interface LoginViewProps {
  onLogin: (user: AuthUser) => void;
  onAdminLogin?: () => void;
  onForgotPassword?: () => void;
}

export default function LoginView({ onLogin, onAdminLogin, onForgotPassword }: LoginViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Sign-up fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupError, setSignupError] = useState('');

  const handleGoogleSignIn = () => {
    window.open('https://accounts.google.com', '_blank', 'width=500,height=600');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    try {
      const res = await authApi.login(loginEmail, loginPassword);
      authStore.setToken(res.token);
      authStore.setUser(res.user);
      onLogin(res.user);
    } catch (err: any) {
      setLoginError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError('');
    if (!firstName.trim() || !lastName.trim()) { setSignupError('Please enter your full name.'); return; }
    if (!/^\d{10}$/.test(phone)) { setSignupError('Enter a valid 10-digit phone number.'); return; }
    if (!/\S+@\S+\.\S+/.test(signupEmail)) { setSignupError('Enter a valid email address.'); return; }
    if (signupPassword.length < 6) { setSignupError('Password must be at least 6 characters.'); return; }
    if (signupPassword !== confirmPassword) { setSignupError('Passwords do not match.'); return; }

    setLoading(true);
    try {
      const res = await authApi.register({ firstName, lastName, email: signupEmail, phone, password: signupPassword });
      authStore.setToken(res.token);
      authStore.setUser(res.user);
      onLogin(res.user);
    } catch (err: any) {
      setSignupError(err.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* ── Left Hero ── */}
      <section className="hidden md:flex w-[55%] relative overflow-hidden items-center p-12">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop" alt="Gourmet Burger" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/60" />
        </div>
        <div className="relative z-10 w-full max-w-xl">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full text-xs font-black uppercase tracking-widest">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" /> Now Open at Vignan
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter">MHP <br /><span className="text-primary-fixed">Smart Canteen</span></h1>
            <p className="text-xl text-white/80 font-medium max-w-md leading-relaxed border-l-4 border-primary pl-6">
              The ultimate dining destination for innovators. Fuel your hustle with Vignan's most premium culinary experience.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-12 left-12 z-10 flex items-center gap-4">
          <div className="flex -space-x-3">
            {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"><img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" /></div>)}
          </div>
          <span className="text-white text-sm font-bold opacity-80 underline decoration-primary decoration-2 underline-offset-4">500+ daily student orders</span>
        </div>
      </section>

      {/* ── Right Form ── */}
      <section className="w-full md:w-[45%] flex flex-col items-center justify-center p-6 md:p-12 lg:p-16 bg-white min-h-screen overflow-y-auto">
        <div className="md:hidden self-start mb-8">
          <span className="text-xl font-black tracking-tight text-primary uppercase">MHP Smart Canteen</span>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-on-surface mb-1">{activeTab === 'login' ? 'Welcome back!' : 'Create account'}</h2>
            <p className="text-on-surface-variant text-sm">{activeTab === 'login' ? 'Sign in to your account to continue.' : 'Fill in your details to join MHP Smart Canteen.'}</p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-outline-variant mb-8">
            {(['login', 'signup'] as const).map(tab => (
              <button key={tab} onClick={() => { setActiveTab(tab); setLoginError(''); setSignupError(''); }}
                className={`px-8 py-3 font-semibold transition-all relative ${activeTab === tab ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}>
                {tab === 'login' ? 'Login' : 'Sign Up'}
                {activeTab === tab && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* ── LOGIN ── */}
            {activeTab === 'login' && (
              <motion.form key="login" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.2 }} className="space-y-5" onSubmit={handleLogin}>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
                    <input type="email" placeholder="you@vignan.ac.in" value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-on-surface">Password</label>
                    <a href="#" onClick={e => { e.preventDefault(); onForgotPassword?.(); }} className="text-xs font-semibold text-primary hover:underline">Forgot Password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
                    <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                      className="w-full pl-10 pr-12 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                    <button type="button" onClick={() => setShowPassword(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
                    <AlertCircle className="w-4 h-4 shrink-0" />{loginError}
                  </motion.div>
                )}
                <button type="submit" disabled={loading} className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-float hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2">
                  {loading ? <><Loader className="w-4 h-4 animate-spin" /> Signing in...</> : 'Login to Canteen'}
                </button>
                <div className="flex items-center gap-4 py-1">
                  <div className="h-px flex-1 bg-outline-variant" />
                  <span className="text-xs font-bold text-outline uppercase tracking-wider">OR CONTINUE WITH</span>
                  <div className="h-px flex-1 bg-outline-variant" />
                </div>
                <button type="button" onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 py-3.5 border border-outline-variant rounded-xl font-semibold text-on-surface hover:bg-surface-container-low transition-all active:scale-[0.98]">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"/></svg>
                  Sign in with Google
                </button>
              </motion.form>
            )}

            {/* ── SIGN UP ── */}
            {activeTab === 'signup' && (
              <motion.form key="signup" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }} className="space-y-4" onSubmit={handleSignup}>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-on-surface">First Name</label>
                    <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                      <input type="text" placeholder="Rahul" value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" required />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-on-surface">Last Name</label>
                    <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                      <input type="text" placeholder="Sharma" value={lastName} onChange={e => setLastName(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" required />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface">Phone Number</label>
                  <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <span className="absolute left-9 top-1/2 -translate-y-1/2 text-sm font-semibold text-on-surface-variant border-r border-outline-variant pr-2">+91</span>
                    <input type="tel" placeholder="98765 43210" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} className="w-full pl-20 pr-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface">Email Address</label>
                  <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <input type="email" placeholder="you@vignan.ac.in" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} className="w-full pl-9 pr-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface">Password</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <input type={showPassword ? 'text' : 'password'} placeholder="Min. 6 characters" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} className="w-full pl-9 pr-10 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" required />
                    <button type="button" onClick={() => setShowPassword(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface">Confirm Password</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <input type={showConfirm ? 'text' : 'password'} placeholder="Re-enter password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full pl-9 pr-10 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" required />
                    <button type="button" onClick={() => setShowConfirm(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors">{showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                  </div>
                </div>
                {signupError && (
                  <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
                    <AlertCircle className="w-4 h-4 shrink-0" />{signupError}
                  </motion.div>
                )}
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" required className="mt-0.5 accent-primary w-4 h-4 cursor-pointer" />
                  <span className="text-xs text-on-surface-variant leading-relaxed">I agree to the <span className="font-bold text-primary">Terms of Service</span> and <span className="font-bold text-primary">Privacy Policy</span></span>
                </label>
                <button type="submit" disabled={loading} className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-float hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2">
                  {loading ? <><Loader className="w-4 h-4 animate-spin" /> Creating account...</> : 'Create Account'}
                </button>
                <div className="flex items-center gap-4 py-1">
                  <div className="h-px flex-1 bg-outline-variant" />
                  <span className="text-xs font-bold text-outline uppercase tracking-wider">OR SIGN UP WITH</span>
                  <div className="h-px flex-1 bg-outline-variant" />
                </div>
                <button type="button" onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 py-3.5 border border-outline-variant rounded-xl font-semibold text-on-surface hover:bg-surface-container-low transition-all active:scale-[0.98]">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"/></svg>
                  Sign up with Google
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-outline-variant space-y-4">
            {onAdminLogin && (
              <button onClick={onAdminLogin} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-outline-variant/60 text-sm font-semibold text-on-surface-variant hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all">
                <ShieldCheck className="w-4 h-4" /> Admin Portal
              </button>
            )}
            <div className="flex flex-wrap justify-between items-center gap-3 text-xs font-bold text-outline">
              <span>© 2026 MHP Smart Canteen</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms</a>
                <a href="#" className="hover:text-primary transition-colors">Support</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
