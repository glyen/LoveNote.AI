'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import { Send, Sparkles, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { tones } from '@/utils/promptBuilder';

export default function WritePage() {
  const [message, setMessage] = useState('');
  const [selectedTone, setSelectedTone] = useState('romantic');
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) {
      alert('Please share your feelings first ❤️');
      return;
    }
    
    setIsGenerating(true);
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: message.trim(),
          tone: selectedTone
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Encode parameters for URL
        const encodedNote = encodeURIComponent(data.note);
        const encodedOriginal = encodeURIComponent(message);
        
        // Navigate to result page with query parameters
        router.push(`/result?note=${encodedNote}&original=${encodedOriginal}&tone=${selectedTone}`);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again!');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <a 
            href="/" 
            className="inline-flex items-center gap-2 text-[#7A1E2D] hover:text-[#E63946] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </a>
          
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7A1E2D] mb-4">
              Create Your Love Note
            </h1>
            <p className="text-xl text-gray-600">
              Let&apos;s turn your feelings into words that touch the heart
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Message Input */}
            <div className="card">
              <label className="block text-lg font-medium text-[#7A1E2D] mb-4">
                <Sparkles className="w-5 h-5 inline mr-2" />
                Share your feelings
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type how you feel... even if it's messy or incomplete
Examples:
• 'I miss you so much'
• 'You make me smile every day'
• 'Just thinking about you...'
• 'Thank you for being you'"
                className="input-field min-h-[180px]"
                disabled={isGenerating}
                maxLength={500}
              />
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-500">
                  {message.length}/500 characters
                </span>
                <span className="text-sm text-[#E63946]">
                  Don&apos;t overthink it—speak from the heart
                </span>
              </div>
            </div>
            
            {/* Tone Selector */}
            <div className="card">
              <label className="block text-lg font-medium text-[#7A1E2D] mb-4">
                Choose your tone
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {tones.map((tone) => (
                  <button
                    key={tone.id}
                    type="button"
                    onClick={() => setSelectedTone(tone.id)}
                    className={`
                      p-4 rounded-lg border-2 transition-all duration-200
                      ${selectedTone === tone.id 
                        ? `${tone.color} border-[#E63946] scale-[1.02] shadow-md` 
                        : `${tone.color.replace('border-', 'border-transparent')} hover:border-[#FADADD]`
                      }
                      flex flex-col items-center justify-center gap-2
                    `}
                    disabled={isGenerating}
                  >
                    <span className="text-2xl">{tone.emoji}</span>
                    <span className="font-medium">{tone.label}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isGenerating || !message.trim()}
                className={`
                  btn-primary text-lg px-12 py-4 inline-flex items-center gap-3
                  ${isGenerating || !message.trim() ? 'opacity-70 cursor-not-allowed' : ''}
                  ${isGenerating ? 'relative' : ''}
                `}
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Crafting your note...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Generate Love Note
                  </>
                )}
              </button>
              
              <p className="text-gray-500 text-sm mt-4">
                3 free notes per day • No login required
              </p>
            </div>
          </form>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}