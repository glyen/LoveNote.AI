'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

interface NoteCardProps {
  content: string;
}

export default function NoteCard({ content }: NoteCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="relative">
      <div className="absolute -top-3 -right-3">
        <button
          onClick={() => setLiked(!liked)}
          className="bg-white p-2 rounded-full shadow-lg hover:scale-110 transition"
        >
          <Heart 
            className={`w-5 h-5 ${liked ? 'fill-rose-red text-rose-red' : 'text-gray-400'}`}
          />
        </button>
      </div>
      
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl border border-soft-pink card-shadow">
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
            {content}
          </p>
        </div>
        
        {/* Decorative corner */}
        <div className="absolute bottom-4 right-4 text-rose-red/20">
          <Heart className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
}