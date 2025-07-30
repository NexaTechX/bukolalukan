import React from 'react';
import { Brain, Target, Shield, Eye, Heart, Key, Users, Lightbulb } from 'lucide-react';

const WhyAffirmation = () => {
  const logicalBenefits = [
    { icon: Brain, text: "Rewires negative thought loops" },
    { icon: Shield, text: "Builds emotional resilience" },
    { icon: Target, text: "Increases focus and goal clarity" },
    { icon: Eye, text: "Activates the brain's reticular system to seek opportunities" }
  ];

  const emotionalBenefits = [
    { icon: Heart, text: "Restores hope" },
    { icon: Lightbulb, text: "Replaces fear with faith" },
    { icon: Users, text: "Reconnects you to who you really are" },
    { icon: Key, text: "Releases you from the prison of past trauma and limiting beliefs" }
  ];

  return (
    <section id="why-affirmation" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Brain className="w-4 h-4" />
              The Science Behind It
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Affirmation Works
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed">
              Affirmation isn't wishful thinking — it's <span className="font-semibold text-indigo-400">mental reprogramming</span>. 
              When you speak a truth over and over, your brain begins to build evidence to support it.
            </p>
          </div>

          {/* Process */}
          <div className="grid lg:grid-cols-4 gap-6 mb-16">
            {['Your actions align', 'Your decisions follow', 'Your reality shifts', 'Your life transforms'].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <p className="text-white font-medium">{step}</p>
              </div>
            ))}
          </div>

          {/* Benefits Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Logical Benefits */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-2">Logically, affirmation:</h3>
              <div className="space-y-4">
                {logicalBenefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-indigo-400 font-bold">✔</span>
                        <p className="text-white">{benefit.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Emotional Benefits */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-2">Emotionally, it:</h3>
              <div className="space-y-4">
                {emotionalBenefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-rose-500/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-rose-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-rose-400 font-bold">•</span>
                        <p className="text-white">{benefit.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-8 lg:p-12">
              <h3 className="text-3xl font-bold text-purple-900 mb-4">
                Ready to Experience the Transformation?
              </h3>
              <p className="text-lg text-purple-800 mb-6">
                Join thousands who have already discovered the life-changing power of intentional words.
              </p>
              <button className="bg-purple-900 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-purple-800 hover:shadow-lg transition-all">
                Start Your Journey Today
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16"></div>
    </section>
  );
};

export default WhyAffirmation;