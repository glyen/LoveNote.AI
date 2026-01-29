import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Heart, Sparkles, Users, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-deep-wine mb-4">
            About LoveNote.AI
          </h1>
          <p className="text-xl text-gray-600">
            Helping people express love, one beautiful message at a time ❤️
          </p>
        </div>

        <div className="space-y-12">
          <section className="bg-white/50 p-8 rounded-2xl border border-soft-pink">
            <div className="flex items-start gap-4">
              <div className="bg-rose-red/10 p-3 rounded-lg">
                <Heart className="w-8 h-8 text-rose-red" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-deep-wine mb-3">Our Story</h2>
                <p className="text-gray-700 leading-relaxed">
                  LoveNote.AI was born from a simple observation: so many people struggle 
                  to express their deepest feelings. We've all been there - staring at a blank 
                  message, wanting to say something meaningful but not finding the right words.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  Our mission is to bridge that gap between feeling and expression. We believe 
                  everyone deserves to share their love beautifully, regardless of how poetic 
                  they feel they are.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-deep-wine mb-8 text-center">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-soft-pink text-center">
                <div className="bg-rose-red/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7 text-rose-red" />
                </div>
                <h3 className="font-bold text-lg mb-2">Human-First AI</h3>
                <p className="text-gray-600">
                  Technology should enhance human connection, not replace it. Our AI sounds human, not robotic.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-soft-pink text-center">
                <div className="bg-rose-red/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-rose-red" />
                </div>
                <h3 className="font-bold text-lg mb-2">Accessibility</h3>
                <p className="text-gray-600">
                  Love notes for everyone. No login required, completely free, and easy to use.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-soft-pink text-center">
                <div className="bg-rose-red/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-7 h-7 text-rose-red" />
                </div>
                <h3 className="font-bold text-lg mb-2">Cultural Sensitivity</h3>
                <p className="text-gray-600">
                  We respect cultural nuances. Our "Naija Sweet" tone celebrates Nigerian love expressions.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-rose-red/5 to-deep-wine/5 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-deep-wine mb-4">FAQs</h2>
            <div className="space-y-4">
              <details className="bg-white p-4 rounded-lg">
                <summary className="font-semibold text-gray-800 cursor-pointer">
                  Is LoveNote.AI really free?
                </summary>
                <p className="mt-2 text-gray-600">
                  Yes! We believe love expression should be accessible to everyone. 
                  You get 3 free notes per day, which is plenty for most people.
                </p>
              </details>
              
              <details className="bg-white p-4 rounded-lg">
                <summary className="font-semibold text-gray-800 cursor-pointer">
                  How does the AI work?
                </summary>
                <p className="mt-2 text-gray-600">
                  We use advanced language models trained on human conversations. 
                  Your input is transformed while keeping your original sentiment intact.
                </p>
              </details>
              
              <details className="bg-white p-4 rounded-lg">
                <summary className="font-semibold text-gray-800 cursor-pointer">
                  Are my messages stored?
                </summary>
                <p className="mt-2 text-gray-600">
                  We don't store your personal messages. Everything is processed in real-time 
                  and not saved to our servers.
                </p>
              </details>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </>
  );
}