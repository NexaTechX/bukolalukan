import React from 'react';
import { Quote, Heart, Sparkles } from 'lucide-react';

const Story = () => {
  return (
    <section id="story" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Opening */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Heart className="w-4 h-4" />
              My Story
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              It started with a whisper and a grandma who chose
              <span className="text-yellow-400"> THE RIGHT WORDS</span>
            </h2>
          </div>

          {/* Story Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.pexels.com/photos/4230630/pexels-photo-4230630.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Grandmother and child moment"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-white leading-relaxed">
                As a child, I watched my grandmother go through hard days. But instead of lashing out, 
                she would pause, look me in the eyes, and speak life. Words that planted seeds of hope:
              </p>
              
              <div className="space-y-4">
                {['"You are loved."', '"You are powerful."', '"You will not be stuck."'].map((quote, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl shadow-sm border-l-4 border-yellow-400">
                    <Quote className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <p className="text-white font-medium text-lg">{quote}</p>
                  </div>
                ))}
              </div>
              
              <p className="text-lg text-white font-medium">
                And something in me believed her.
              </p>
            </div>
          </div>

          {/* Transformation */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 text-white border border-white/20">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <Sparkles className="w-8 h-8 text-yellow-400 mb-4" />
                <h3 className="text-2xl lg:text-3xl font-bold mb-6">The Transformation</h3>
                <p className="text-lg text-white leading-relaxed mb-6">
                  Years later, when life hit me in waves… confusion, loss, self-doubt. I did what she did.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <p className="text-white">I began to speak the future I wanted to see</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <p className="text-white">With each word, something shifted</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <p className="text-white">I started seeing affirmations in action</p>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <p className="text-2xl font-bold text-yellow-400 mb-2">
                    "I visualized the life I wanted"
                  </p>
                  <p className="text-xl text-white">
                    then used my words to create it.
                  </p>
                </div>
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

export default Story;