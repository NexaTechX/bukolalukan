import React from 'react';
import { Book, Gift, ArrowRight, Star } from 'lucide-react';

const BookSection = () => {
  const situations = [
    "When you feel stuck",
    "When fear grips you", 
    "When hope fades",
    "When you want more",
    "When you're chasing purpose",
    "When you're raising a child to believe in more"
  ];

  return (
    <section id="book" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Book Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl blur-lg opacity-30"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <Book className="w-8 h-8 text-purple-400" />
                  <h3 className="text-2xl font-bold text-white">The Affirmation Queen Book</h3>
                </div>
                <img
                  src="https://images.pexels.com/photos/1319571/pexels-photo-1319571.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="The Affirmation Queen Book"
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-white ml-2">(4.9/5 from 2,847 readers)</span>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Gift className="w-4 h-4" />
                Life-Changing Tool
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                This isn't just a book.
                <span className="block text-yellow-400">It's a life tool.</span>
              </h2>

              <p className="text-lg text-white mb-8 leading-relaxed">
                Inside, you'll find the exact affirmations that changed my life and the lives of thousands. 
                Organized for real situations:
              </p>

              {/* Situations List */}
              <div className="grid md:grid-cols-2 gap-3 mb-10">
                {situations.map((situation, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-white/20">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <p className="text-white font-medium">{situation}</p>
                  </div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">You Too Can Start Today</h3>
                <p className="text-purple-100 mb-4">
                  Whether you're in a good season or crawling out of a dark one, this book is your reminder:
                </p>
                <div className="space-y-2 mb-6">
                  <p className="text-purple-100">• You still have power.</p>
                  <p className="text-purple-100">• You still have a voice.</p>
                  <p className="text-purple-100">• And the future is still yours to speak into being.</p>
                </div>
                <button className="bg-yellow-400 text-purple-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 hover:shadow-lg transition-all flex items-center gap-2 group">
                  <Gift className="w-5 h-5" />
                  Grab Your Copy Today
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16"></div>
    </section>
  );
};

export default BookSection;