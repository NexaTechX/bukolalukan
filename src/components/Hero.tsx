import React from 'react';
import { Star, ArrowRight, Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-pink-300 rounded-full blur-2xl"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-6 pt-20 pb-16 flex flex-col lg:flex-row items-center min-h-screen">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Transforming Lives Through Words
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              MIND
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Affirmation
              </span>
              <span className="block text-3xl lg:text-5xl font-light">Queen</span>
            </h1>
          </div>

          <p className="text-xl lg:text-2xl text-purple-100 mb-8 font-light">
            Words Create Worlds
          </p>

          <p className="text-lg text-purple-200 mb-12 max-w-2xl leading-relaxed">
            Transform your reality through the power of intentional words. Join thousands who have discovered 
            that the right affirmations don't just change your thoughts—they change your life.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-purple-900 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 group">
              Explore My Offers
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-900 transition-all duration-300 flex items-center gap-2 group">
              <Heart className="w-5 h-5" />
              Book Me to Speak
            </button>
          </div>
        </div>

        {/* Right Content - Image */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl blur-lg opacity-30"></div>
            <img
              src="https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Bukola - The Affirmation Queen"
              className="relative w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-sm text-white p-4 rounded-2xl">
              <p className="text-sm font-medium">✨ "You are powerful"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 bg-gradient-to-b from-white to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;