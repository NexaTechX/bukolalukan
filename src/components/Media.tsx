import React from 'react';
import { Tv, Radio, FileText, Award } from 'lucide-react';

const Media = () => {
  const features = [
    {
      type: "TV",
      icon: Tv,
      title: "Good Morning America",
      description: "Featured segment on the power of positive self-talk"
    },
    {
      type: "Podcast",
      icon: Radio,
      title: "The Tony Robbins Podcast",
      description: "Deep dive into mindset transformation techniques"
    },
    {
      type: "Magazine",
      icon: FileText,
      title: "Oprah Magazine",
      description: "Cover story: 'Words That Changed Everything'"
    },
    {
      type: "Award",
      icon: Award,
      title: "TEDx Speaker",
      description: "Most watched talk: 'The Science of Self-Affirmation'"
    }
  ];

  return (
    <section id="media" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              Media Coverage
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              As Seen In...
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Recognized globally for transformative work in mindset and affirmation practices
            </p>
          </div>

          {/* Featured Media */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:shadow-lg transition-shadow text-center border border-white/20">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="text-xs font-medium text-purple-400 uppercase tracking-wide mb-2">
                    {feature.type}
                  </div>
                  <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 lg:p-12 text-white">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-2">2M+</div>
                <p className="text-purple-100">Social Media Followers</p>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-2">150+</div>
                <p className="text-purple-100">Media Appearances</p>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-2">50K+</div>
                <p className="text-purple-100">Lives Transformed</p>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-2">25+</div>
                <p className="text-purple-100">Countries Reached</p>
              </div>
            </div>
          </div>

          {/* Press Kit CTA */}
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Looking to Feature Bukola?
            </h3>
            <p className="text-white mb-6">
              Download our complete press kit with high-resolution photos, bio, and speaking topics.
            </p>
            <button className="bg-purple-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-purple-700 hover:shadow-lg transition-all">
              Download Press Kit
            </button>
          </div>
        </div>
      </div>
      
      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16"></div>
    </section>
  );
};

export default Media;