import React, { useState } from 'react';
import { Mail, MessageCircle, Calendar, Send, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiry: 'general',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const socialLinks = [
    { icon: Instagram, label: "Instagram", color: "hover:text-pink-500" },
    { icon: Twitter, label: "Twitter", color: "hover:text-blue-400" },
    { icon: Youtube, label: "YouTube", color: "hover:text-red-500" },
    { icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-600" }
  ];

  return (
    <section id="contact" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <MessageCircle className="w-4 h-4" />
              Get In Touch
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Let's Connect
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Ready to start your transformation journey or bring the power of affirmation to your event?
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Inquiry Type
                  </label>
                  <select
                    value={formData.inquiry}
                    onChange={(e) => setFormData({...formData, inquiry: e.target.value})}
                    className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/10 backdrop-blur-sm text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  >
                    <option value="general">General Question</option>
                    <option value="speaking">Speaking Engagement</option>
                    <option value="mentorship">Mentorship Inquiry</option>
                    <option value="workshop">Workshop Booking</option>
                    <option value="media">Media & Press</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={5}
                    className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Tell me about your needs and how I can help..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl p-8 text-purple-900">
                <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-900 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-purple-700">hello@affirmationqueen.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-900 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-medium">Speaking Bookings</p>
                      <p className="text-purple-700">bookings@affirmationqueen.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6">Follow the Journey</h3>
                <p className="text-white mb-6">
                  Join our community of transformation and get daily inspiration on social media.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <button
                        key={index}
                        className={`flex items-center gap-3 p-4 border border-white/20 rounded-xl hover:border-transparent hover:shadow-md transition-all group ${social.color}`}
                      >
                        <Icon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                        <span className="font-medium text-white">{social.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Daily Affirmations</h3>
                <p className="text-purple-100 mb-6">
                  Get powerful affirmations and mindset tips delivered to your inbox every morning to start your day with intention.
                </p>
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-xl text-purple-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                  <button className="bg-yellow-400 text-purple-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 hover:shadow-lg transition-all">
                    Join
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;