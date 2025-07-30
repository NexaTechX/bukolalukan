import React from 'react';
import { Users, School, Home, Heart } from 'lucide-react';

const Impact = () => {
  const impacts = [
    {
      icon: Users,
      title: "Children in classrooms",
      description: "Building confidence and self-belief from an early age"
    },
    {
      icon: Heart,
      title: "Mothers rebuilding their self-worth",
      description: "Rediscovering their value and breaking negative cycles"
    },
    {
      icon: School,
      title: "Young adults breaking cycles",
      description: "Overcoming shame, depression, and fear to step into their power"
    },
    {
      icon: Home,
      title: "Families transformed",
      description: "Creating morning affirmation rituals that change entire households"
    }
  ];

  return (
    <section id="impact" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              I've Watched It <span className="text-yellow-400">Change Lives</span>
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed">
              Affirmation has freed minds and set people free across all walks of life
            </p>
          </div>

          {/* Impact Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {impacts.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 border border-white/20">
                  <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-purple-900" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{impact.title}</h3>
                  <p className="text-white text-sm leading-relaxed">{impact.description}</p>
                </div>
              );
            })}
          </div>

          {/* Testimonial Examples */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <p className="text-white italic mb-4">
                "Some families now speak these affirmations over their children every morning."
              </p>
              <div className="flex items-center gap-2 text-yellow-400">
                <Home className="w-4 h-4" />
                <span className="text-sm font-medium">Family Transformation</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <p className="text-white italic mb-4">
                "Some schools have made it a daily habit for students."
              </p>
              <div className="flex items-center gap-2 text-yellow-400">
                <School className="w-4 h-4" />
                <span className="text-sm font-medium">Educational Impact</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <p className="text-white italic mb-4">
                "Others use it as a tool for healing, motivation, or simply surviving hard days."
              </p>
              <div className="flex items-center gap-2 text-yellow-400">
                <Heart className="w-4 h-4" />
                <span className="text-sm font-medium">Personal Healing</span>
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

export default Impact;