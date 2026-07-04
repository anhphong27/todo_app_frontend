import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthViewProps {
  onLoginSuccess: (email: string) => void;
  isLoggedIn: boolean;
  currentUserEmail: string;
  onLogout: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  onLoginSuccess,
  isLoggedIn,
  currentUserEmail,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('hello@example.com');
  const [password, setPassword] = useState('password123');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;

    if (activeTab === 'login') {
      setSuccessMsg('Welcome back to your space!');
    } else {
      setSuccessMsg('Your creative space is ready!');
    }

    // Delay callback so user can see the beautiful entry transition
    setTimeout(() => {
      onLoginSuccess(email.trim());
      setSuccessMsg('');
    }, 1200);
  };

  if (isLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-12 text-center space-y-6 bg-[#fcfaf9] border border-[#eae8e7] rounded-[24px] p-8 shadow-[0_8px_30px_rgb(210,125,86,0.03)] animate-fadeIn">
        <div className="w-16 h-16 bg-[#4A5D4E]/10 rounded-full flex items-center justify-center mx-auto text-[#4A5D4E]">
          <CheckCircle2 size={32} />
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold text-gray-800">You are logged in!</h3>
          <p className="text-xs text-gray-400 mt-1.5 font-sans">Currently inside the workspace as</p>
          <div className="mt-2 inline-block px-3 py-1 bg-[#4A5D4E]/15 text-[#4A5D4E] rounded-full text-xs font-semibold font-mono">
            {currentUserEmail}
          </div>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">
          Your thoughts, custom categories, and subscription preferences are saved securely to your persistent local browser container.
        </p>

        <button
          onClick={onLogout}
          className="w-full py-3 bg-[#D27D56] hover:bg-[#b7613a] text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
        >
          Sign Out of Workspace
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-6 animate-fadeIn">
      {/* Outer container mimicking the screenshot frame */}
      <div className="bg-[#fcfaf9] border border-[#eae8e7] rounded-[24px] overflow-hidden shadow-[0_8px_32px_rgba(210,125,86,0.03)] flex flex-col">
        {/* Main Content Card */}
        <div className="p-8 pb-6 text-center">
          <h1 className="text-4xl font-display font-extrabold text-[#4A5D4E] tracking-tight">NotesApp</h1>
          <p className="text-xs text-gray-400 font-medium mt-1 font-sans">A place for your thoughts.</p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-[#f0eded]">
          <button
            onClick={() => { setActiveTab('login'); setSuccessMsg(''); }}
            className={`flex-1 py-3 text-sm font-semibold transition-all relative cursor-pointer ${
              activeTab === 'login' ? 'text-[#4A5D4E]' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Log In
            {activeTab === 'login' && (
              <motion.span layoutId="authTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D27D56]" />
            )}
          </button>
          <button
            onClick={() => { setActiveTab('signup'); setSuccessMsg(''); }}
            className={`flex-1 py-3 text-sm font-semibold transition-all relative cursor-pointer ${
              activeTab === 'signup' ? 'text-[#4A5D4E]' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Sign Up
            {activeTab === 'signup' && (
              <motion.span layoutId="authTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D27D56]" />
            )}
          </button>
        </div>

        {/* Form area */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {successMsg ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-[#4A5D4E]/10 border border-[#4A5D4E]/20 rounded-xl text-center space-y-2.5"
            >
              <Sparkles className="text-[#4A5D4E] mx-auto animate-bounce" size={24} />
              <p className="text-sm font-semibold text-[#4A5D4E] font-display italic">{successMsg}</p>
              <p className="text-[10px] text-gray-400 font-sans">Entering secure node...</p>
            </motion.div>
          ) : (
            <>
              {/* Email field */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] hover:bg-[#f0eded] border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#4A5D4E] focus:ring-1 focus:ring-[#4A5D4E] transition-all"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">Password</label>
                  <button
                    type="button"
                    onClick={() => alert("Simulated password reset sent to your email!")}
                    className="text-xs font-semibold text-[#D27D56] hover:underline"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] hover:bg-[#f0eded] border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#4A5D4E] focus:ring-1 focus:ring-[#4A5D4E] transition-all"
                  />
                </div>
              </div>

              {/* Action Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-3.5 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white font-display font-semibold text-lg rounded-full flex items-center justify-center gap-2 transition-all shadow-[0_4px_12px_rgba(74,93,78,0.15)] cursor-pointer mt-4"
              >
                <span>Enter Workspace</span>
                <ArrowRight size={18} />
              </motion.button>
            </>
          )}
        </form>

        {/* Footer info text */}
        <div className="bg-[#f6f3f2] py-4 text-center border-t border-[#eae8e7] text-xs text-gray-500 font-display italic">
          {activeTab === 'login' ? 'Welcome back to your space!' : 'Begin your organic thought journey!'}
        </div>
      </div>
    </div>
  );
};
