'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Copy, Heart, Share2, ArrowLeft, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ResultPage() {
  const router = useRouter();
  const [note, setNote] = useState('');
  const [originalMessage, setOriginalMessage] = useState('');
  const [tone, setTone] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (router.isReady) {
      const { note: encodedNote, original, tone } = router.query;
      
      if (encodedNote && typeof encodedNote === 'string') {
        setNote(decodeURIComponent(encodedNote));
      }
      
      if (original && typeof original === 'string') {
        setOriginalMessage(decodeURIComponent(original));
      }
      
      if (tone && typeof tone === 'string') {
        setTone(tone);
      }
    }
  }, [router.isReady, router.query]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(note);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnWhatsApp = () => {
    const encodedMessage = encodeURIComponent(`${note}\n\n💌 Made with LoveNote.AI`);
    const url = `https://wa.me/?text=${encodedMessage}`;
    window.open(url, '_blank');
  };

  const getToneEmoji = (toneId: string) => {
    const emojis: Record<string, string> = {
      romantic: '❤️',
      funny: '😂',
      deep: '🥹',
      'short-sweet': '✨',
      'naija-sweet': '🇳🇬'
    };
    return emojis[toneId] || '💌';
  };

  if (!note) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FADADD] border-t-[#E63946] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your love note...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <a 
            href="/write" 
            className="inline-flex items-center gap-2 text-[#7A1E2D] hover:text-[#E63946] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Create another note
          </a>
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[#FADADD] text-[#7A1E2D] px-4 py-2 rounded-full mb-4">
              <span className="text-lg">{getToneEmoji(tone)}</span>
              <span className="font-medium">Your {tone.replace('-', ' ')} love note</span>
            </div>
            <h1 className="text-4xl font-bold text-[#7A1E2D]">
              Your beautiful message is ready
            </h1>
            <p className="text-gray-600 mt-2">
              Share it with someone special
            </p>
          </div>
          
          {/* Original Message (Collapsible) */}
          <details className="mb-6">
            <summary className="text-[#7A1E2D] hover:text-[#E63946] cursor-pointer font-medium flex items-center gap-2">
              <span>✨ See what you started with</span>
            </summary>
            <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-600 italic">&ldquo;{originalMessage}&rdquo;</p>
            </div>
          </details>
          
          {/* Generated Note Card */}
          <div className="card mb-8">
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-[#E63946] flex items-center justify-center">
                <Heart className="w-3 h-3 text-white" fill="white" />
              </div>
              
              <div className="p-2">
                <div className="bg-gradient-to-r from-[#FFF7F2] to-[#FADADD] rounded-lg p-8">
                  <div className="text-center mb-6">
                    <Heart className="w-8 h-8 text-[#E63946] mx-auto mb-2" fill="#E63946" />
                    <h3 className="text-lg font-semibold text-[#7A1E2D]">
                      A Love Note For You
                    </h3>
                  </div>
                  
                  <div className="text-xl text-gray-800 leading-relaxed text-center whitespace-pre-line">
                    {note}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-[#FADADD] text-center">
                    <p className="text-sm text-gray-500">
                      Made with ❤️ by LoveNote.AI
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Share Buttons */}
          <div className="card">
            <h3 className="text-lg font-medium text-[#7A1E2D] mb-4">
              Share your love note
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              {/* WhatsApp Button */}
              <button
                onClick={shareOnWhatsApp}
                className="flex items-center justify-center gap-3 bg-green-600 text-white px-6 py-4 rounded-lg hover:bg-green-700 transition-colors font-medium text-lg"
              >
                <Share2 className="w-5 h-5" />
                Send on WhatsApp 💚
              </button>
              
              {/* Copy Button */}
              <button
                onClick={copyToClipboard}
                className="flex items-center justify-center gap-3 bg-[#7A1E2D] text-white px-6 py-4 rounded-lg hover:bg-[#5a1622] transition-colors font-medium text-lg"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    Copy Text
                  </>
                )}
              </button>
            </div>
            
            {/* Create Another */}
            <div className="mt-8 pt-6 border-t border-[#FADADD]">
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <p className="text-gray-600">
                  Want to try a different tone or message?
                </p>
                <a 
                  href="/write" 
                  className="btn-secondary inline-flex items-center gap-2 px-6 py-3"
                >
                  Create Another Note
                </a>
              </div>
            </div>
          </div>
          
          {/* Tips */}
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-[#FADADD]/30 rounded-lg">
              <h4 className="font-medium text-[#7A1E2D] mb-2">💡 Tip #1</h4>
              <p className="text-sm text-gray-600">
                Add a personal memory to make it even more special
              </p>
            </div>
            <div className="p-4 bg-[#FADADD]/30 rounded-lg">
              <h4 className="font-medium text-[#7A1E2D] mb-2">💡 Tip #2</h4>
              <p className="text-sm text-gray-600">
                Send it at a meaningful time (morning or before bed)
              </p>
            </div>
            <div className="p-4 bg-[#FADADD]/30 rounded-lg">
              <h4 className="font-medium text-[#7A1E2D] mb-2">💡 Tip #3</h4>
              <p className="text-sm text-gray-600">
                Follow up with a call or visit for maximum impact
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}