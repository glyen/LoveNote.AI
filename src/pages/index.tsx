import { Sparkles, Heart, MessageSquare, Share2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <main className="flex-grow">
        <section className="pt-12 pb-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E63946] to-[#7A1E2D] text-white px-6 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Perfect for Valentine&apos;s Day</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-[#7A1E2D] mb-6 leading-tight">
                Struggling to find
                <span className="block text-[#E63946]">the right words?</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Let LoveNote.AI transform your feelings into beautiful, heartfelt messages.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/write" 
                  className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  Write a Love Note
                </a>
                <a 
                  href="#how-it-works" 
                  className="bg-white text-[#7A1E2D] border-2 border-[#FADADD] px-8 py-4 rounded-lg hover:bg-[#FFF7F2] transition-colors text-lg font-medium inline-flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  How it Works
                </a>
              </div>
            </div>

            {/* Features Grid */}
            <div id="how-it-works" className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="card text-center">
                <div className="w-12 h-12 rounded-full bg-[#FADADD] flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-6 h-6 text-[#E63946]" />
                </div>
                <h3 className="text-xl font-bold text-[#7A1E2D] mb-3">1. Share Your Feelings</h3>
                <p className="text-gray-600">
                  Type how you feel—even if it&apos;s messy or incomplete. We understand real emotions.
                </p>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 rounded-full bg-[#FADADD] flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-[#E63946]" />
                </div>
                <h3 className="text-xl font-bold text-[#7A1E2D] mb-3">2. Choose Your Tone</h3>
                <p className="text-gray-600">
                  Romantic, funny, deep, or Naija sweet—pick the perfect voice for your message.
                </p>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 rounded-full bg-[#FADADD] flex items-center justify-center mx-auto mb-4">
                  <Share2 className="w-6 h-6 text-[#E63946]" />
                </div>
                <h3 className="text-xl font-bold text-[#7A1E2D] mb-3">3. Share Instantly</h3>
                <p className="text-gray-600">
                  Send directly via WhatsApp or copy your beautiful love note with one click.
                </p>
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-gradient-to-r from-[#FFF7F2] to-[#FADADD] rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-center text-[#7A1E2D] mb-10">
                Loved by Thousands
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    text: "My girlfriend thought I hired a professional writer! This app saved Valentine's Day for me.",
                    author: "David, Lagos"
                  },
                  {
                    text: "As someone who struggles with words, this made expressing my feelings so much easier. The Naija tone is perfect!",
                    author: "Chioma, Abuja"
                  },
                  {
                    text: "Simple, beautiful, and effective. Shared 3 notes today already via WhatsApp!",
                    author: "Sarah, Port Harcourt"
                  }
                ].map((testimonial, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Heart key={i} className="w-4 h-4 text-[#E63946] fill-[#E63946]" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                    <p className="font-medium text-[#7A1E2D]">— {testimonial.author}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}