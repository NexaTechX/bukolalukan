import React from 'react';
import { Heart, Download, Sparkles, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl blur-lg opacity-20"></div>
              <img
                src="https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Bukola - The Mind & Affirmation Queen"
                className="relative w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
                <div className="flex items-center gap-2 text-purple-400 mb-1">
                  <Award className="w-5 h-5" />
                  <span className="font-bold text-white">50,000+</span>
                </div>
                <p className="text-sm text-white">Lives Transformed</p>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-yellow-400 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 text-purple-900 mb-1">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-bold">100+</span>
                </div>
                <p className="text-sm text-purple-700">Speaking Events</p>
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Heart className="w-4 h-4" />
                About Me
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Who Is the Mind & 
                <span className="text-yellow-400"> Affirmation Queen?</span>
              </h2>

              <div className="space-y-6 text-lg text-white leading-relaxed">
                <p>
                  I'm Bukola, and my journey into mindset work began with watching my grandmother 
                  choose powerful words during her hardest moments. That early lesson in the 
                  transformative power of intentional language became the foundation of everything I do.
                </p>

                <p>
                  What started as personal healing has grown into a global movement. Through my 
                  affirmations, books, and speaking engagements, I've had the privilege of watching 
                  thousands of people reclaim their power and rewrite their stories.
                </p>

                <p>
                  My mission is simple but profound: to help you own your voice and shape your mind 
                  for success. Because I believe that when you change your words, you change your world.
                </p>
              </div>

              {/* Key Achievements */}
              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <h4 className="font-bold text-white mb-2">The Affirmations Movement</h4>
                  <p className="text-sm text-white">
                    Created a global community of people using daily affirmations to transform their lives
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <h4 className="font-bold text-white mb-2">Speaking Impact</h4>
                  <p className="text-sm text-white">
                    Delivered life-changing keynotes across schools, corporations, and conferences worldwide
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Start Your Transformation Today</h3>
                <p className="text-purple-100 mb-4">
                  Get my free daily affirmations guide and begin rewiring your mind for success.
                </p>
                <button className="bg-yellow-400 text-purple-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 hover:shadow-lg transition-all flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Download Free Guide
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

export default About;