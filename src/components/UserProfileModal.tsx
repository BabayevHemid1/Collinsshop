import React from 'react';
import { X, User as UserIcon, Mail, Phone, Calendar, ShoppingBag, LogOut, ShieldCheck, CheckCircle, Clock } from 'lucide-react';
import { User } from '../types';

interface UserProfileModalProps {
  user: User;
  onClose: () => void;
  onLogout: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ user, onClose, onLogout }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0b0c10] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-gray-100">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-indigo-900/30 p-6 border-b border-white/5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-purple-600 to-indigo-600 p-0.5 shadow-xl shadow-purple-900/30 shrink-0">
              <div className="w-full h-full bg-[#0b0c10] rounded-[14px] flex items-center justify-center">
                <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-blue-400 to-purple-400 uppercase">
                  {user.name ? user.name.slice(0, 2) : 'C'}
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">{user.name}</h3>
                {user.isGuest ? (
                  <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-[10px] font-bold">
                    Qonaq
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Təsdiqlənib
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Profile Info Details */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
              <Phone className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Əlaqə Nömrəsi</span>
                <span className="text-gray-200 font-medium">{user.phone || 'Təyin edilməyib'}</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Qeydiyyat Tarixi</span>
                <span className="text-gray-200 font-medium">{user.createdAt}</span>
              </div>
            </div>
          </div>

          {/* Sifariş Tariçəsi */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-purple-400" />
                <span>Sifariş Tariçəsi ({user.orders.length})</span>
              </h4>
            </div>

            {user.orders.length === 0 ? (
              <div className="p-6 text-center bg-black/40 rounded-xl border border-white/5 text-gray-400 text-xs">
                Sizin hələ ki aktiv sifarişiniz yoxdur. Saytdakı məhsullardan birini seçərək sifariş verə bilərsiniz.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                {user.orders.map((order) => (
                  <div key={order.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between gap-3 text-xs hover:border-white/10 transition">
                    <div>
                      <span className="font-semibold text-white block">{order.productName}</span>
                      <div className="flex items-center gap-2 text-gray-400 text-[11px] mt-0.5">
                        <span>{order.duration}</span>
                        <span>•</span>
                        <span>{order.date}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-purple-300 block">{order.price} AZN</span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-medium mt-0.5">
                        <CheckCircle className="w-3 h-3" /> {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-4">
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="py-2.5 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 text-xs font-semibold transition flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Hesabdan Çıx</span>
            </button>

            <button
              onClick={onClose}
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xs shadow-md hover:opacity-95 transition"
            >
              Bağla
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
