import React from 'react';
import { BookOpen, Mic, Users, MapPin, Briefcase, Heart, ArrowRight } from 'lucide-react';

const Offers = () => {
  const offers = [
    {
      icon: BookOpen,
      title: "Mind & Affirmation Materials",
      description: "Digital and physical tools to reprogram your thoughts, build inner strength, and shift limiting beliefs.",
      color: "from-purple-500 to-indigo-500",
      bgColor: "bg-white/10 backdrop-blur-sm border border-white/20"
    },
    {
      icon: Mic,
      title: "Book Me for Speaking",
      description: "Dynamic keynotes and workshops for conferences, schools, corporate events, and women's platforms.",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-white/10 backdrop-blur-sm border border-white/20"
    },
    {
      icon: Users,
      title: "Mentorship",
      description: "One-on-one and group mentorship programs designed to help you build self-trust, purpose, and power.",
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-white/10 backdrop-blur-sm border border-white/20"
    },
    {
      icon: MapPin,
      title: "I AM Workshop (Tour)",
      description: "A powerful immersive experience touring cities globally, helping people reclaim identity, self-love, and confidence.",
      color: "from-teal-500 to-cyan-500",
      bgColor: "bg-white/10 backdrop-blur-sm border border-white/20"
    },
    {
      icon: Briefcase,
      title: "Training Vision",
      description: "Custom mindset and affirmation trainings for organizations, churches, and leadership teams.",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-white/10 backdrop-blur-sm border border-white/20"
    },
    {
      icon: Heart,
      title: "Books",
      description: "Published works by Bukola that explore identity, healing, confidence, and growth through personal storytelling.",
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-white/10 backdrop-blur-sm border border-white/20"
    }
  ];

  return (
    <section id="offers" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Briefcase className="w-4 h-4" />
              My Services
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Work With Me — Here's How I Can
              <span className="text-yellow-400"> Serve You</span>
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Choose the path that resonates with your journey of transformation and growth
            </p>
          </div>

          {/* Offers Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, index) => {
              const Icon = offer.icon;
              return (
                <div key={index} className={`${offer.bgColor} rounded-3xl p-8 hover:shadow-lg transition-all duration-300 group cursor-pointer`}>
                  <div className={`w-16 h-16 bg-gradient-to-r ${offer.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4">{offer.title}</h3>
                  <p className="text-white leading-relaxed mb-6">{offer.description}</p>
                  
                  <div className="flex items-center text-purple-400 font-medium group-hover:gap-3 transition-all">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 lg:p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Life?</h3>
              <p className="text-lg text-purple-100 mb-6 max-w-2xl mx-auto">
                Every journey starts with a single step. Let's discuss which path is right for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-yellow-400 text-purple-900 px-10 py-4 rounded-full font-semibold text-lg hover:bg-yellow-300 hover:shadow-lg transition-all">
                  Schedule a Consultation
                </button>
                <button className="border-2 border-white text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 hover:shadow-lg transition-all">
                  Download Service Guide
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

export default Offers;