import React from 'react';
import { Calendar, MapPin, Users, Star, ArrowRight } from 'lucide-react';

const Events = () => {
  const upcomingEvents = [
    {
      city: "New York",
      date: "March 15, 2025",
      venue: "Madison Square Garden Theatre",
      status: "Few Seats Left"
    },
    {
      city: "Los Angeles",
      date: "March 22, 2025", 
      venue: "The Greek Theatre",
      status: "Available"
    },
    {
      city: "Chicago",
      date: "April 5, 2025",
      venue: "Chicago Theatre",
      status: "Available"
    },
    {
      city: "Atlanta",
      date: "April 12, 2025",
      venue: "Fox Theatre",
      status: "Early Bird"
    }
  ];

  const testimonials = [
    {
      text: "The I AM Workshop completely transformed how I see myself. I left feeling like a completely new person.",
      author: "Sarah M.",
      location: "Houston"
    },
    {
      text: "Bukola's energy is infectious. This workshop gave me tools I use every single day.",
      author: "Michael R.",
      location: "Miami"
    },
    {
      text: "I've attended many self-help events, but nothing compares to the I AM experience.",
      author: "Jennifer L.",
      location: "Seattle"
    }
  ];

  return (
    <section id="events" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Calendar className="w-4 h-4" />
              Live Events
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Join the Movement — Upcoming
              <span className="text-yellow-400"> I AM Workshop Tour</span>
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Experience the power of community transformation in person. These immersive workshops 
              will help you reclaim your identity, self-love, and confidence.
            </p>
          </div>

          {/* Event Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow group border border-white/20">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{event.city}</h3>
                    <div className="flex items-center gap-2 text-white mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white">
                      <MapPin className="w-4 h-4" />
                      <span>{event.venue}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    event.status === 'Few Seats Left' ? 'bg-red-100 text-red-700' :
                    event.status === 'Early Bird' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {event.status}
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:gap-3">
                  Reserve Your Seat
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>

          {/* Event Photos */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center text-white mb-8">
              Experience from Past Events
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <img
                src="https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Workshop audience engagement"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Bukola speaking on stage"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Participants celebrating breakthrough"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h3 className="text-2xl font-bold text-center text-white mb-8">
              What Attendees Are Saying
            </h3>
            <div className="grid lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white italic mb-4">"{testimonial.text}"</p>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span className="font-medium text-white">{testimonial.author}</span>
                    <span className="text-white">• {testimonial.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16"></div>
    </section>
  );
};

export default Events;