import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Lock, Mail, Eye, EyeOff, ArrowLeft, Loader, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import { authApi, authStore } from '../api/client';

interface AdminLoginViewProps {
  onAdminLogin: () => void;
  onBack: () => void;
}

export default function AdminLoginView({ onAdminLogin, onBack }: AdminLoginViewProps) {
  // Login state
  const [email, setEmail] = useState('admin@mhpcanteen.com');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Change password state
  const [showChangePw, setShowChangePw] = useState(false);
  const [cpCurrent, setCpCurrent] = useState('');
  const [cpNew, setCpNew] = useState('');
  const [cpConfirm, setCpConfirm] = useState('');
  const [showCpCurrent, setShowCpCurrent] = useState(false);
  const [showCpNew, setShowCpNew] = useState(false);
  const [cpError, setCpError] = useState('');
  const [cpSuccess, setCpSuccess] = useState('');
  const [cpLoading, setCpLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.adminLogin(email, password);
      authStore.setToken(res.token);
      authStore.setUser(res.user);
      onAdminLogin();
    } catch (err: any) {
      setError(err.message || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setCpError('');
    setCpSuccess('');
    if (cpNew.length < 6) { setCpError('New password must be at least 6 characters.'); return; }
    if (cpNew !== cpConfirm) { setCpError('Passwords do not match.'); return; }

    // Must be logged in as admin to change password
    const token = authStore.getToken();
    if (!token) {
      // Log in first to get a token, then change password
      setCpLoading(true);
      try {
        const res = await authApi.adminLogin(email, cpCurrent);
        authStore.setToken(res.token);
        authStore.setUser(res.user);
      } catch {
        setCpError('Current password is incorrect — please verify it.');
        setCpLoading(false);
        return;
      }
    }

    setCpLoading(true);
    try {
      await authApi.changePassword(cpCurrent, cpNew);
      setCpSuccess('Password changed successfully! Use your new password to log in.');
      setCpCurrent(''); setCpNew(''); setCpConfirm('');
      authStore.clearToken();
      authStore.clearUser();
      setTimeout(() => { setShowChangePw(false); setCpSuccess(''); }, 3000);
    } catch (err: any) {
      setCpError(err.message || 'Failed to change password.');
    } finally {
      setCpLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Canteen
        </button>

        <AnimatePresence mode="wait">
          {!showChangePw ? (
            <motion.div key="login" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-7 h-7 text-primary" />
                </div>
                <h1 className="text-2xl font-black text-on-surface">Admin Portal</h1>
                <p className="text-sm text-gray-500 mt-1">MHP Smart Canteen Management</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="admin@mhpcanteen.com"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type={showPass ? 'text' : 'password'} value={password}
                      onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                    <button type="button" onClick={() => setShowPass(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                    <AlertCircle className="w-4 h-4 shrink-0" />{error}
                  </motion.div>
                )}

                <button type="submit" disabled={loading}
                  className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 active:scale-[0.98] transition-all shadow-sm disabled:opacity-60 flex items-center justify-center gap-2">
                  {loading ? <><Loader className="w-4 h-4 animate-spin" /> Signing in...</> : 'Sign In as Admin'}
                </button>
              </form>

              <button onClick={() => setShowChangePw(true)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-gray-300 text-sm font-semibold text-gray-500 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all">
                <KeyRound className="w-4 h-4" /> Change Admin Password
              </button>
            </motion.div>
          ) : (
            <motion.div key="change-pw" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <KeyRound className="w-7 h-7 text-primary" />
                </div>
                <h1 className="text-2xl font-black text-on-surface">Change Password</h1>
                <p className="text-sm text-gray-500 mt-1">Update your admin password</p>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Current Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type={showCpCurrent ? 'text' : 'password'} value={cpCurrent}
                      onChange={e => setCpCurrent(e.target.value)} placeholder="Current password"
                      className="w-full pl-9 pr-10 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                    <button type="button" onClick={() => setShowCpCurrent(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showCpCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type={showCpNew ? 'text' : 'password'} value={cpNew}
                      onChange={e => setCpNew(e.target.value)} placeholder="Min. 6 characters"
                      className="w-full pl-9 pr-10 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                    <button type="button" onClick={() => setShowCpNew(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showCpNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Confirm New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="password" value={cpConfirm}
                      onChange={e => setCpConfirm(e.target.value)} placeholder="Re-enter new password"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
                  </div>
                </div>

                {cpError && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                    <AlertCircle className="w-4 h-4 shrink-0" />{cpError}
                  </motion.div>
                )}
                {cpSuccess && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 px-3 py-2 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />{cpSuccess}
                  </motion.div>
                )}

                <button type="submit" disabled={cpLoading}
                  className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 active:scale-[0.98] transition-all shadow-sm disabled:opacity-60 flex items-center justify-center gap-2">
                  {cpLoading ? <><Loader className="w-4 h-4 animate-spin" /> Updating...</> : 'Update Password'}
                </button>
              </form>

              <button onClick={() => { setShowChangePw(false); setCpError(''); setCpSuccess(''); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-gray-300 text-sm font-semibold text-gray-500 hover:border-primary/40 hover:text-primary transition-all">
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
