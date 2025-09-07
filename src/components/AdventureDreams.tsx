import React, { useState } from 'react';
import { Mountain, Plane, Camera, Heart, MapPin } from 'lucide-react';

interface AdventureDreamsProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const AdventureDreams: React.FC<AdventureDreamsProps> = ({ setCurrentPage }) => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const dreamLocations = [
    {
      id: 'kashmir',
      name: 'Kashmir',
      emoji: '🏔️',
      description: 'Paradise on Earth with snow-capped mountains',
      activities: ['Snow activities', 'Mountain views', 'Dal Lake', 'Saffron gardens'],
      image: 'https://images.pexels.com/photos/17829692/pexels-photo-17829692.jpeg',
      color: 'from-blue-400 to-indigo-600',
      position: { top: '25%', left: '75%' },
    },
    {
      id: 'switzerland',
      name: 'Switzerland',
      emoji: '🇨🇭',
      description: 'Alpine adventures and magical landscapes',
      activities: ['Bungee jumping', 'Skiing', 'Mountain trains', 'Chocolate tours'],
      image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg',
      color: 'from-green-400 to-blue-600',
      position: { top: '30%', left: '45%' },
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500 mb-6">
            Adventure Dreams 🌏
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            One day, Sara, you'll conquer mountains and touch the sky!
          </p>
        </div>

        {/* Interactive World Map */}
        <div className="relative mb-16 bg-gradient-to-br from-sky-100 to-blue-200 rounded-3xl p-8 shadow-xl">
          <div className="relative h-96 bg-gradient-to-br from-green-200 via-blue-300 to-blue-400 rounded-2xl overflow-hidden">
            {/* Decorative continents */}
            <div className="absolute inset-0">
              {/* Simple continent shapes */}
              <div className="absolute top-1/4 left-1/4 w-32 h-24 bg-green-400 rounded-full opacity-60"></div>
              <div className="absolute top-1/3 right-1/4 w-40 h-32 bg-green-400 rounded-lg opacity-60"></div>
              <div className="absolute bottom-1/4 left-1/3 w-28 h-20 bg-green-400 rounded-full opacity-60"></div>
            </div>

            {/* Location pins */}
            {dreamLocations.map(location => (
              <div
                key={location.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={location.position}
                onClick={() => setSelectedLocation(location.id === selectedLocation ? null : location.id)}
              >
                <div className={`w-8 h-8 bg-gradient-to-r ${location.color} rounded-full shadow-lg hover:scale-125 transition-all duration-300 flex items-center justify-center animate-pulse`}>
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1 shadow-lg opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-bold text-gray-800 whitespace-nowrap">{location.name} {location.emoji}</p>
                </div>
              </div>
            ))}

            {/* Airplane animation */}
            <div className="absolute top-1/2 left-0 animate-bounce">
              <Plane className="w-6 h-6 text-white transform rotate-45" />
            </div>
          </div>
        </div>

        {/* Location Details */}
        {selectedLocation && (
          <div className="mb-16">
            {dreamLocations.filter(loc => loc.id === selectedLocation).map(location => (
              <div key={location.id} className="bounce-in">
                <div className={`bg-gradient-to-br ${location.color} rounded-3xl p-8 shadow-xl text-white`}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-4xl font-bold bubbly mb-4 flex items-center gap-3">
                        {location.name} {location.emoji}
                      </h3>
                      <p className="text-xl handwriting mb-6 leading-relaxed">
                        {location.description}
                      </p>
                      
                      <h4 className="text-2xl font-bold bubbly mb-4">Dream Activities:</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {location.activities.map((activity, index) => (
                          <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                            <p className="bubbly">{activity}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="relative">
                      <img 
                        src={location.image} 
                        alt={location.name}
                        className="w-full h-64 object-cover rounded-2xl shadow-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                      <Camera className="absolute bottom-4 right-4 w-8 h-8 text-white opacity-80" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Adventure Promise */}
        <div className="text-center p-8 bg-gradient-to-r from-pink-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/30 mb-12">
          <Mountain className="w-16 h-16 text-purple-500 mx-auto mb-6" />
          <h3 className="text-3xl font-bold handwriting text-gray-700 mb-4">
            Adventure Promise
          </h3>
          <p className="text-xl bubbly text-gray-600 leading-relaxed max-w-3xl mx-auto">
            "One day, Sara, you'll bungee jump from Swiss mountains, ski through Kashmir valleys, 
            and create memories that will last forever. The world is waiting for your adventurous spirit! 🌟"
          </p>
          <Heart className="w-8 h-8 text-pink-500 mx-auto mt-6 animate-pulse" />
        </div>

        {/* Navigation */}
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('gallery')}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-green-300/50"
          >
            Photo Gallery 📸
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdventureDreams;