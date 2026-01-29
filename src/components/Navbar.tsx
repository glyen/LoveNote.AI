import { Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#FADADD]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#E63946] to-[#7A1E2D] flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-2xl font-bold text-[#7A1E2D]">
              LoveNote<span className="text-[#E63946]">.AI</span>
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="/" 
              className="text-[#7A1E2D] hover:text-[#E63946] transition-colors font-medium"
            >
              Home
            </a>
            <a 
              href="/write" 
              className="btn-primary text-sm px-4 py-2"
            >
              Write Note
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}