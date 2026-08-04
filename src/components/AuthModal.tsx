import React, { useState } from 'react';
import { X, User as UserIcon, Mail, Phone, Lock, ArrowRight, ShieldCheck, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Zəhmət olmasa ad və soyadınızı daxil edin.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setError('Keçərli e-poçt ünvanı daxil edin.');
        return;
      }
      if (!phone.trim() || phone.length < 9) {
        setError('Zəhmət olmasa əlaqə nömrənizi qeyd edin (məs: 0501234567).');
        return;
      }
      if (!password || password.length < 4) {
        setError('Şifrə ən azı 4 simvoldan ibarət olmalıdır.');
        return;
      }

      setLoading(true);
      setTimeout(() => {
        const newUser: User = {
          id: 'user_' + Date.now(),
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          orders: [
            {
              id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
              productName: 'Xoş gəldiniz bonus hesabı',
              duration: 'Xüsusi',
              price: 0,
              contactMethod: 'whatsapp',
              date: new Date().toLocaleDateString('az-AZ'),
              status: 'Çatdırıldı'
            }
          ],
          createdAt: new Date().toLocaleDateString('az-AZ')
        };

        localStorage.setItem('collins_shop_user', JSON.stringify(newUser));
        onLoginSuccess(newUser);
        setLoading(false);
        onClose();
      }, 600);
    } else {
      // Login mode
      if (!email.trim()) {
        setError('Zəhmət olmasa e-poçt və ya telefon nömrənizi daxil edin.');
        return;
      }
      if (!password) {
        setError('Zəhmət olmasa şifrənizi daxil edin.');
        return;
      }

      setLoading(true);
      setTimeout(() => {
        // Find existing user or generate user session
        const stored = localStorage.getItem('collins_shop_user');
        let loggedUser: User;
        if (stored) {
          loggedUser = JSON.parse(stored);
        } else {
          loggedUser = {
            id: 'user_' + Date.now(),
            name: email.split('@')[0] || 'Müştəri',
            email: email.includes('@') ? email : `${email}@user.com`,
            phone: '+994 50 987 89 13',
            orders: [],
            createdAt: new Date().toLocaleDateString('az-AZ')
          };
        }
        localStorage.setItem('collins_shop_user', JSON.stringify(loggedUser));
        onLoginSuccess(loggedUser);
        setLoading(false);
        onClose();
      }, 600);
    }
  };

  const handleQuickGuestLogin = () => {
    setLoading(true);
    setTimeout(() => {
      const guestUser: User = {
        id: 'guest_' + Date.now(),
        name: 'Qonaq İstifadəçi',
        email: 'qonaq@collinsshop.az',
        phone: '0509878913',
        isGuest: true,
        orders: [],
        createdAt: new Date().toLocaleDateString('az-AZ')
      };
      localStorage.setItem('collins_shop_user', JSON.stringify(guestUser));
      onLoginSuccess(guestUser);
      setLoading(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#0b0c10] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-gray-100">
        
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-indigo-600/20 p-6 pb-4 border-b border-white/5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">Collins Shop Hesabı</h3>
              <p className="text-xs text-gray-400">Şəxsi kabinet və hızlı sifariş imkanı</p>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex mt-4 p-1 bg-black/40 rounded-xl border border-white/5">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Daxil Ol</span>
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                mode === 'register'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Qeydiyyat</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Ad və Soyad
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Məs: Əli Əliyev"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              E-poçt ünvanı
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="nümunə@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Əlaqə Telefonu (WhatsApp)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  placeholder="050 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              Şifrə
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-purple-900/40 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>{mode === 'login' ? 'Daxil Ol' : 'Qeydiyyatı Tamamla'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Quick guest option */}
          <div className="relative my-4 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <span className="relative px-3 bg-[#0b0c10] text-[11px] text-gray-400 uppercase tracking-wider font-semibold">
              və ya
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickGuestLogin}
            className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-semibold transition flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Qonaq kimi sürətli davam et</span>
          </button>
        </form>
      </div>
    </div>
  );
};
