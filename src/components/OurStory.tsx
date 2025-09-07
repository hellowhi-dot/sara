import React, { useState } from 'react';
import { Waves, MessageCircle, Car, Instagram, Utensils } from 'lucide-react';

interface OurStoryProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const OurStory: React.FC<OurStoryProps> = ({ setCurrentPage }) => {
  const [activeStory, setActiveStory] = useState<number | null>(null);

  const storyMoments = [
    {
      id: 1,
      icon: Waves,
      emoji: '🏊‍♀️',
      title: 'Swimming Pool',
      subtitle: 'Where it all began',
      description: 'That awkward but sweet start when everything was new',
      message: 'Sometimes the best stories start with nervous butterflies! 😅',
      color: 'from-blue-400 to-cyan-500',
      position: 'left',
    },
    {
      id: 2,
      icon: Waves,
      emoji: '💨',
      title: 'Breathing Help',
      subtitle: 'asked for help',
      description: 'When you asked for help with breathing techniques',
      message: 'The moment we became comfortable to talk 🌸',
      color: 'from-green-400 to-emerald-500',
      position: 'right',
    },
    {
      id: 3,
      icon: Utensils,
      emoji: '🍛',
      title: 'Onam Sadya',
      subtitle: 'Cultural celebration',
      description: 'Sharing the beautiful tradition of Onam feast together',
      message: 'Food tastes better when shared with special people! 🌺',
      color: 'from-orange-400 to-red-500',
      position: 'left',
    },
    {
      id: 4,
      icon: Car,
      emoji: '🚗',
      title: 'Hostel Drop',
      subtitle: 'Walking together',
      description: 'Scooty things to the hostel and the selfie where i kept looking at your cute smile',
      message: 'Small gestures, big feelings Thanks for hosting me💖',
      color: 'from-purple-400 to-pink-500',
      position: 'right',
    },
    {
      id: 5,
      icon: Instagram,
      emoji: '💬',
      title: 'Instagram ',
      subtitle: 'Digital connection',
      description: 'Long conversations and getting to know each other better',
      message: 'Words that built bridges between hearts 💕',
      color: 'from-pink-400 to-rose-500',
      position: 'left',
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6">
            Our Beautiful Story 💫
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Every moment till now with you has been a precious memory
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-400 via-purple-400 to-blue-400 opacity-30"></div>

          {storyMoments.map((moment, index) => {
            const IconComponent = moment.icon;
            const isLeft = moment.position === 'left';
            
            return (
              <div
                key={moment.id}
                className={`relative flex items-center mb-16 ${isLeft ? 'justify-start' : 'justify-end'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full z-10 shadow-lg">
                  <div className="w-full h-full rounded-full bg-white scale-50"></div>
                </div>

                {/* Story card */}
                <div
                  className={`w-full md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}
                  onMouseEnter={() => setActiveStory(moment.id)}
                  onMouseLeave={() => setActiveStory(null)}
                >
                  <div className={`bg-gradient-to-br ${moment.color} rounded-3xl p-6 shadow-xl hover-lift transform transition-all duration-500 ${
                    activeStory === moment.id ? 'scale-105' : ''
                  }`}>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                      <div className="flex items-center mb-4">
                        <div className="text-4xl mr-4">{moment.emoji}</div>
                        <div>
                          <h3 className="text-2xl font-bold text-white bubbly">{moment.title}</h3>
                          <p className="text-white/80 handwriting text-lg">{moment.subtitle}</p>
                        </div>
                      </div>
                      
                      <p className="text-white text-lg leading-relaxed mb-4 bubbly">
                        {moment.description}
                      </p>
                      
                      {activeStory === moment.id && (
                        <div className="bounce-in bg-white/30 rounded-xl p-4 mt-4">
                          <p className="text-white handwriting text-xl text-center">
                            {moment.message}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom message */}
        <div className="text-center mt-16 p-8 bg-white/20 backdrop-blur-md rounded-3xl border border-white/30">
          <p className="text-2xl handwriting text-gray-700 leading-relaxed">
            "Just a few moments so far, but plenty more ahead.✨"
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setCurrentPage('adventure')}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-300/50"
          >
            Adventure Dreams 🌟
          </button>
        </div>
      </div>
    </div>
  );
};

export default OurStory;