'use client';

import { useState } from 'react';
import { Copy, RefreshCw, MessageCircle } from 'lucide-react';

interface ShareButtonsProps {
  message: string;
  onRegenerate?: () => void;
}

export default function ShareButtons({ message, onRegenerate }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareOnWhatsApp = () => {
    const encodedMessage = encodeURIComponent(`${message}\n\n💌 Made with LoveNote.AI ❤️\n👉 lovenote.ai`);
    const url = `https://wa.me/?text=${encodedMessage}`;
    window.open(url, '_blank');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = message;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-4">
      {/* WhatsApp Button */}
      <button
        onClick={shareOnWhatsApp}
        className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <MessageCircle className="w-5 h-5" />
        <span>Send on WhatsApp 💚</span>
      </button>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={copyToClipboard}
          className="flex items-center justify-center gap-2 bg-deep-wine hover:bg-deep-wine/90 text-white font-medium py-2.5 px-4 rounded-lg transition"
        >
          <Copy className="w-4 h-4" />
          {copied ? 'Copied! 📋' : 'Copy Text'}
        </button>
        
        <button
          onClick={onRegenerate}
          className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-black text-white font-medium py-2.5 px-4 rounded-lg transition"
        >
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </button>
      </div>

      {/* New Note Button */}
      <button
        onClick={() => window.location.href = '/write'}
        className="w-full border-2 border-rose-red text-rose-red hover:bg-rose-red hover:text-white font-medium py-2.5 px-4 rounded-lg transition"
      >
        ✨ Write Another Love Note
      </button>

      {/* Viral Hook */}
      <div className="pt-4 border-t border-gray-200">
        <p className="text-center text-gray-500 text-sm">
          💌 Made with ❤️ by LoveNote.AI
          <br />
          <span className="text-xs">Share the love with someone special!</span>
        </p>
      </div>
    </div>
  );
}