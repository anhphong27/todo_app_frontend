import React, { useState, useEffect } from 'react';
import { Mail, Lock, ArrowRight, Sparkles, Database, Bell, LogOut, ShieldCheck, Zap, Flame, User as UserIcon, Edit2, Check, X, Phone, AtSign } from 'lucide-react';
import { motion } from 'motion/react';
import { User, UserProfile } from '../types';
import profileAvatar from '@/assets/profile_avatar.jpg';
import { api } from '../api';

interface AuthViewProps {
  onLoginSuccess: (username: string) => void;
  isLoggedIn: boolean;
  currentUserEmail: string;
  onLogout: () => void;
  user?: User;
}

export const AuthView: React.FC<AuthViewProps> = ({
  onLoginSuccess,
  isLoggedIn,
  currentUserEmail,
  onLogout,
  user,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    phone_number: '',
    bio: '',
    avatar_url: ''
  });

  useEffect(() => {
    if (isLoggedIn) {
      api.profile.get().then((data: UserProfile) => {
        setProfileData(data);
        setEditForm({
          full_name: data.full_name || '',
          phone_number: data.phone_number || '',
          bio: data.bio || '',
          avatar_url: data.avatar_url || ''
        });
      }).catch(console.error);
    }
  }, [isLoggedIn]);

  const handleSaveProfile = async () => {
    try {
      const updated = await api.profile.update(editForm);
      setProfileData(updated);
      setIsEditingProfile(false);
    } catch (err: any) {
      alert(err.message || 'Failed to update profile');
    }
  };
  
  // Settings toggles (mock)
  const [emailNotify, setEmailNotify] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!username.trim() || !password) return;

    if (activeTab === 'signup') {
      if (!email.trim()) {
        setErrorMsg('Email is required for signup.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
    }

    try {
      if (activeTab === 'login') {
        const res = await api.auth.login({ username, password });
        localStorage.setItem('access_token', res.access);
        localStorage.setItem('refresh_token', res.refresh);
        setSuccessMsg('Welcome back to your space!');
        
        setTimeout(() => {
          onLoginSuccess(username.trim());
          setSuccessMsg('');
        }, 1200);
      } else {
        await api.auth.register({ 
          username, 
          email: email.trim(), 
          phone_number: phoneNumber.trim(),
          password 
        });
        setSuccessMsg('Account created successfully! Please log in.');
        
        setTimeout(() => {
          setSuccessMsg('');
          setPassword('');
          setConfirmPassword('');
          setPhoneNumber('');
          setActiveTab('login');
        }, 1500);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please try again.');
    }
  };

  const handleClearCache = () => {
    if (window.confirm('Are you sure you want to reset your thoughts garden?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  if (isLoggedIn) {
    const capacity = user?.noteLimit || 10;
    const notesCount = user?.notesCount || 0;
    const isPro = user?.plan === 'Pro';
    const percent = Math.min(100, (notesCount / capacity) * 100);

    return (
      <div className="max-w-3xl mx-auto my-6 animate-fadeIn font-sans space-y-6 relative">
        
        {/* Profile Card */}
        <div className="bg-[#fcfaf9] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(210,125,86,0.03)] dark:shadow-none transition-all duration-300">
          {/* Cover Banner */}
          <div className="h-32 md:h-40 w-full bg-gradient-to-r from-earth-moss to-sage-highlight dark:from-earth-moss/80 dark:to-sage-highlight/80 relative">
             {/* decorative patterns could go here */}
          </div>
          
          <div className="px-6 md:px-8 pb-8 relative">
            <div className="flex justify-between items-end -mt-12 md:-mt-16 mb-4">
              <div className="relative inline-block">
                <img 
                  src={profileData?.avatar_url || profileAvatar} 
                  alt="Workspace Profile Avatar" 
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#fcfaf9] dark:border-zinc-900 shadow-md mx-auto bg-gray-100 dark:bg-zinc-800"
                />
                <span className="absolute bottom-1 right-2 w-6 h-6 md:w-8 md:h-8 bg-earth-moss dark:bg-sage-highlight border-2 border-[#fcfaf9] dark:border-zinc-900 rounded-full flex items-center justify-center" title="Workspace Owner">
                  <ShieldCheck size={14} className="text-white dark:text-zinc-900" />
                </span>
              </div>
              
              <button 
                onClick={() => setIsEditingProfile(true)}
                className="mb-2 px-4 py-2 text-xs md:text-sm font-bold text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-700 rounded-full transition-all flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <Edit2 size={14} />
                Edit Profile
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-charcoal-soot dark:text-zinc-100 tracking-tight">
                    {profileData?.full_name || profileData?.username || currentUserEmail}
                  </h2>
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-display font-semibold tracking-wider uppercase border ${
                    isPro 
                      ? 'bg-clay-terracotta/10 border-clay-terracotta/30 text-clay-terracotta dark:bg-clay-terracotta/20 dark:border-clay-terracotta/40 dark:text-sunset-accent' 
                      : 'bg-earth-moss/10 border-earth-moss/30 text-earth-moss dark:bg-earth-moss/20 dark:border-earth-moss/40 dark:text-sage-highlight'
                  }`}>
                    <span>{user?.plan || 'Free'} Plan</span>
                  </div>
                </div>
                <p className="text-sm font-mono text-gray-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
                  <AtSign size={12} /> {profileData?.username || currentUserEmail.split('@')[0]}
                </p>
              </div>

              {profileData?.bio && (
                <p className="text-sm text-gray-600 dark:text-zinc-300 font-sans leading-relaxed max-w-2xl">
                  {profileData.bio}
                </p>
              )}

              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800/50 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-zinc-800">
                  <Mail size={14} className="text-clay-terracotta dark:text-sunset-accent" />
                  <span>{profileData?.email || currentUserEmail}</span>
                </div>
                {(profileData?.phone_number || '') && (
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800/50 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-zinc-800">
                    <Phone size={14} className="text-earth-moss dark:text-sage-highlight" />
                    <span>{profileData.phone_number}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Workspace Storage Card */}
        <div className="bg-[#fcfaf9] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] p-6 md:p-8 shadow-[0_8px_30px_rgba(210,125,86,0.03)] dark:shadow-none flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-between transition-all duration-300">
          <div className="flex-1 w-full space-y-4">
            <h3 className="text-xs font-sans font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
              <Database size={14} /> Workspace Storage
            </h3>
            
            <div className="space-y-3.5">
              <div className="flex justify-between items-baseline">
                <span className="text-base font-display font-semibold text-charcoal-soot dark:text-zinc-300">Thoughts Harvested</span>
                <span className="text-sm font-bold text-gray-500 dark:text-zinc-400 font-mono">
                  {notesCount} / {capacity} slots
                </span>
              </div>
              
              <div className="w-full h-4 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden transition-colors">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-earth-moss to-clay-terracotta dark:from-sage-highlight dark:to-sunset-accent"
                />
              </div>
              
              <p className="text-xs text-gray-400 dark:text-zinc-500 leading-relaxed font-sans italic">
                {isPro 
                  ? `You're on the Pro plan! You've filled ${Math.round(percent)}% of your expanded capacity.` 
                  : `You've filled ${Math.round(percent)}% of your free capacity.`}
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto flex-shrink-0">
             <button
              onClick={onLogout}
              className="w-full md:w-auto px-8 py-3.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/45 text-red-600 dark:text-red-400 text-sm font-display font-semibold rounded-[24px] flex items-center justify-center gap-2 transition-colors cursor-pointer border border-transparent dark:border-red-950/30"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Edit Profile Modal */}
        {isEditingProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[#fcfaf9] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] p-6 w-full max-w-md shadow-2xl relative overflow-hidden">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-display font-bold text-charcoal-soot dark:text-zinc-100">Edit Profile</h3>
                <button 
                  onClick={() => {
                    setIsEditingProfile(false);
                    if (profileData) {
                      setEditForm({
                        full_name: profileData.full_name || '',
                        phone_number: profileData.phone_number || '',
                        bio: profileData.bio || '',
                        avatar_url: profileData.avatar_url || ''
                      });
                    }
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 mb-2">
                   <img 
                    src={editForm.avatar_url || profileAvatar} 
                    alt="Preview Avatar" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-earth-moss/20 dark:border-sage-highlight/20"
                  />
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Avatar URL</label>
                    <input 
                      type="text" 
                      value={editForm.avatar_url}
                      onChange={(e) => setEditForm({...editForm, avatar_url: e.target.value})}
                      className="w-full mt-1 px-3 py-2.5 text-sm bg-white dark:bg-zinc-950 border border-[#eae8e7] dark:border-zinc-800 rounded-xl focus:outline-none focus:border-[#4A5D4E] dark:focus:border-[#BFE982] transition-colors shadow-sm"
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Full Name</label>
                  <input 
                    type="text" 
                    value={editForm.full_name}
                    onChange={(e) => setEditForm({...editForm, full_name: e.target.value})}
                    className="w-full mt-1 px-3 py-2.5 text-sm bg-white dark:bg-zinc-950 border border-[#eae8e7] dark:border-zinc-800 rounded-xl focus:outline-none focus:border-[#4A5D4E] dark:focus:border-[#BFE982] transition-colors shadow-sm"
                    placeholder="Your Name"
                  />
                </div>
                
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Phone Number</label>
                  <input 
                    type="text" 
                    value={editForm.phone_number}
                    onChange={(e) => setEditForm({...editForm, phone_number: e.target.value})}
                    className="w-full mt-1 px-3 py-2.5 text-sm bg-white dark:bg-zinc-950 border border-[#eae8e7] dark:border-zinc-800 rounded-xl focus:outline-none focus:border-[#4A5D4E] dark:focus:border-[#BFE982] transition-colors shadow-sm"
                    placeholder="Phone"
                  />
                </div>
                
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Bio</label>
                  <textarea 
                    value={editForm.bio}
                    onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                    className="w-full mt-1 px-3 py-2.5 text-sm bg-white dark:bg-zinc-950 border border-[#eae8e7] dark:border-zinc-800 rounded-xl focus:outline-none focus:border-[#4A5D4E] dark:focus:border-[#BFE982] transition-colors shadow-sm resize-none h-24"
                    placeholder="A short bio..."
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-8 flex gap-3">
                <button 
                  onClick={() => {
                    setIsEditingProfile(false);
                    if (profileData) {
                      setEditForm({
                        full_name: profileData.full_name || '',
                        phone_number: profileData.phone_number || '',
                        bio: profileData.bio || '',
                        avatar_url: profileData.avatar_url || ''
                      });
                    }
                  }}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-700 dark:text-zinc-300 font-display font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveProfile}
                  className="flex-1 py-3 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white font-display font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                >
                  <Check size={16} /> Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-6 animate-fadeIn font-sans">
      <div className="bg-[#fcfaf9] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] overflow-hidden shadow-[0_8px_32px_rgba(210,125,86,0.03)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex flex-col transition-colors duration-300">
        <div className="p-8 pb-6 text-center">
          <h1 className="text-4xl font-display font-extrabold italic text-[#4A5D4E] dark:text-[#BFE982] tracking-tight">NotesApp</h1>
          <p className="text-xs text-gray-400 dark:text-zinc-500 font-medium mt-1.5 font-sans">A place for your thoughts.</p>
        </div>

        <div className="flex border-b border-[#f0eded] dark:border-zinc-800 font-display">
          <button
            onClick={() => { setActiveTab('login'); setSuccessMsg(''); setErrorMsg(''); }}
            className={`flex-1 py-3 text-sm font-semibold transition-all relative cursor-pointer ${
              activeTab === 'login' 
                ? 'text-[#4A5D4E] dark:text-[#BFE982]' 
                : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
            }`}
          >
            Log In
            {activeTab === 'login' && (
              <motion.span layoutId="authTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D27D56]" />
            )}
          </button>
          <button
            onClick={() => { setActiveTab('signup'); setSuccessMsg(''); setErrorMsg(''); }}
            className={`flex-1 py-3 text-sm font-semibold transition-all relative cursor-pointer ${
              activeTab === 'signup' 
                ? 'text-[#4A5D4E] dark:text-[#BFE982]' 
                : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
            }`}
          >
            Sign Up
            {activeTab === 'signup' && (
              <motion.span layoutId="authTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D27D56]" />
            )}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {successMsg ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-[#4A5D4E]/10 dark:bg-[#4A5D4E]/20 border border-[#4A5D4E]/20 dark:border-[#4A5D4E]/30 rounded-[24px] text-center space-y-2.5"
            >
              <Sparkles className="text-[#4A5D4E] dark:text-[#BFE982] mx-auto animate-bounce" size={24} />
              <p className="text-sm font-semibold text-[#4A5D4E] dark:text-[#BFE982] font-display italic">{successMsg}</p>
              <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-sans">Entering secure node...</p>
            </motion.div>
          ) : (
            <>
              {errorMsg && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl text-center">
                  {errorMsg}
                </div>
              )}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-bold text-gray-650 dark:text-zinc-400 uppercase tracking-widest pl-1 font-sans">Username</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500" size={16} />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full pl-11 pr-4 py-3 bg-[#f6f3f2] dark:bg-zinc-800/80 hover:bg-[#f0eded] dark:hover:bg-zinc-800/60 border border-transparent dark:border-zinc-700/80 rounded-[24px] text-sm text-[#333333] dark:text-zinc-200 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
                  />
                </div>
              </div>

              {activeTab === 'signup' && (
                <div className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-gray-650 dark:text-zinc-400 uppercase tracking-widest pl-1 font-sans">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500" size={16} />
                      <input
                        type="email"
                        required={activeTab === 'signup'}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full pl-11 pr-4 py-3 bg-[#f6f3f2] dark:bg-zinc-800/80 hover:bg-[#f0eded] dark:hover:bg-zinc-800/60 border border-transparent dark:border-zinc-700/80 rounded-[24px] text-sm text-[#333333] dark:text-zinc-200 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-gray-650 dark:text-zinc-400 uppercase tracking-widest pl-1 font-sans">Phone Number (Optional)</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500" size={16} />
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="Enter your phone number"
                        className="w-full pl-11 pr-4 py-3 bg-[#f6f3f2] dark:bg-zinc-800/80 hover:bg-[#f0eded] dark:hover:bg-zinc-800/60 border border-transparent dark:border-zinc-700/80 rounded-[24px] text-sm text-[#333333] dark:text-zinc-200 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center pl-1">
                  <label className="text-[10px] font-bold text-gray-650 dark:text-zinc-400 uppercase tracking-widest font-sans">Password</label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500" size={16} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 bg-[#f6f3f2] dark:bg-zinc-800/80 hover:bg-[#f0eded] dark:hover:bg-zinc-800/60 border border-transparent dark:border-zinc-700/80 rounded-[24px] text-sm text-[#333333] dark:text-zinc-200 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
                  />
                </div>
              </div>

              {activeTab === 'signup' && (
                <div className="space-y-1.5 text-left">
                  <div className="flex justify-between items-center pl-1">
                    <label className="text-[10px] font-bold text-gray-650 dark:text-zinc-400 uppercase tracking-widest font-sans">Confirm Password</label>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500" size={16} />
                    <input
                      type="password"
                      required={activeTab === 'signup'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3 bg-[#f6f3f2] dark:bg-zinc-800/80 hover:bg-[#f0eded] dark:hover:bg-zinc-800/60 border border-transparent dark:border-zinc-700/80 rounded-[24px] text-sm text-[#333333] dark:text-zinc-200 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
                    />
                  </div>
                </div>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-3.5 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white font-display font-semibold text-sm rounded-[24px] flex items-center justify-center gap-2 transition-all shadow-[0_4px_12px_rgba(74,93,78,0.15)] cursor-pointer mt-4"
              >
                <span>{activeTab === 'login' ? 'Enter Workspace' : 'Create Workspace'}</span>
                <ArrowRight size={16} />
              </motion.button>
            </>
          )}
        </form>

        <div className="bg-[#f6f3f2] dark:bg-zinc-900/60 py-4 text-center border-t border-[#eae8e7] dark:border-zinc-800 text-xs text-gray-500 dark:text-zinc-400 font-display italic transition-colors duration-300">
          {activeTab === 'login' ? 'Welcome back to your space!' : 'Begin your organic thought journey!'}
        </div>
      </div>
    </div>
  );
};
