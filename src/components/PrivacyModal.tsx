import React from 'react';
import { X, Shield, Lock } from 'lucide-react';
import { PRIVACY_CONTENT } from '../data/content';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#141414] border border-[#C9A227]/40 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-[#1A1A1A] border-b border-[#C9A227]/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#C9A227]" />
            <h3 className="text-base sm:text-lg font-bold text-white">{PRIVACY_CONTENT.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#0F0F0F] border border-[#C9A227]/30 text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 text-right max-h-[75vh] overflow-y-auto">
          {PRIVACY_CONTENT.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2 p-4 rounded-2xl bg-[#0D0D0D] border border-[#C9A227]/15">
              <h4 className="text-sm font-bold text-[#E5C76B]">{sec.heading}</h4>
              <p className="text-xs sm:text-sm text-[#F5F0E6]/85 font-light leading-relaxed">
                {sec.text}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-[#181818] border-t border-[#C9A227]/20 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#E5C76B] to-[#C9A227] text-xs font-bold text-black hover:opacity-90 transition-opacity"
          >
            بستن حریم خصوصی
          </button>
        </div>

      </div>
    </div>
  );
};
