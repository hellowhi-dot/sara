import React, { useState } from 'react';
import { Calendar, Heart, MapPin, Mountain, Waves, Snowflake } from 'lucide-react';

interface AboutSaraProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const AboutSara: React.FC<AboutSaraProps> = ({ setCurrentPage }) => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const favorites = [
    {
      id: 1,
      icon: Calendar,
      emoji: '🎂',
      title: 'Birthday',
      value: '9th February',
      message: "Let's celebrate together! 🎉",
      color: 'from-pink-400 to-rose-500',
    },
    {
      id: 2,
      icon: Heart,
      emoji: '🍫',
      title: 'Favorite Chocolate',
      value: 'Sweet Delights',
      message: 'Life is like chocolate, sweet! 🍫',
      color: 'from-amber-400 to-orange-500',
    },
    {
      id: 3,
      icon: Heart,
      emoji: '🍲',
      title: 'Food Love',
      value: 'Biryani Mandi',
      message: 'Delicious memories! 😋',
      color: 'from-green-400 to-emerald-500',
    },
    {
      id: 4,
      icon: Snowflake,
      emoji: '❄️',
      title: 'Loves',
      value: 'Snow',
      message: 'Pure magic in white! ❄️',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      id: 5,
      icon: Waves,
      emoji: '🌆',
      title: 'Special Place',
      value: 'Marine Drive, Raipur',
      message: 'Beautiful memories here! 🌊',
      color: 'from-purple-400 to-violet-500',
    },
    {
      id: 6,
      icon: Mountain,
      emoji: '🌍',
      title: 'Dream Places',
      value: 'Kashmir & Switzerland',
      message: 'Adventure awaits! 🏔️',
      color: 'from-indigo-400 to-blue-600',
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6">
            All About Sara ✨
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Here are all the wonderful things that make Sara special
          </p>
        </div>

        {/* Favorites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {favorites.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="flip-card h-64"
                onMouseEnter={() => setFlippedCard(item.id)}
                onMouseLeave={() => setFlippedCard(null)}
              >
                <div className={`flip-card-inner h-full ${flippedCard === item.id ? '[transform:rotateY(180deg)]' : ''}`}>
                  {/* Front of card */}
                  <div className={`flip-card-front absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl p-6 shadow-xl hover-lift`}>
                    <div className="h-full flex flex-col items-center justify-center text-white text-center">
                      <div className="text-6xl mb-4">{item.emoji}</div>
                      <h3 className="text-2xl font-bold bubbly mb-2">{item.title}</h3>
                      <p className="text-xl handwriting opacity-90">{item.value}</p>
                      <IconComponent className="w-8 h-8 mt-4 opacity-70" />
                    </div>
                  </div>

                  {/* Back of card */}
                  <div className={`flip-card-back absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl p-6 shadow-xl`}>
                    <div className="h-full flex flex-col items-center justify-center text-white text-center">
                      <Heart className="w-12 h-12 mb-6 animate-pulse" />
                      <p className="text-2xl handwriting leading-relaxed">{item.message}</p>
                      <div className="mt-6 flex space-x-2">
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center space-x-6">
          <button
            onClick={() => setCurrentPage('story')}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-300/50"
          >
            Our Story 💕
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutSara;