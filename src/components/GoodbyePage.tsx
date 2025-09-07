import React, { useState, useEffect } from 'react';
import { Heart, Star, Gift } from 'lucide-react';

interface GoodbyePageProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const GoodbyePage: React.FC<GoodbyePageProps> = ({ setCurrentPage }) => {
  const [balloons, setBalloons] = useState<Array<{ id: number; left: number; delay: number; color: string }>>([]);
  const [showMessage, setShowMessage] = useState(false);
  const [showFinalNote, setShowFinalNote] = useState(false);

  useEffect(() => {
    // Create floating heart balloons
    const newBalloons = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      color: ['text-pink-400', 'text-rose-500', 'text-red-400', 'text-purple-400'][Math.floor(Math.random() * 4)],
    }));
    setBalloons(newBalloons);

    setTimeout(() => setShowMessage(true), 1000);
    setTimeout(() => setShowFinalNote(true), 3000);
  }, []);

  return (
    <div className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Floating heart balloons */}
      {balloons.map(balloon => (
        <div
          key={balloon.id}
          className={`absolute ${balloon.color} opacity-60 animate-bounce`}
          style={{
            left: `${balloon.left}%`,
            top: `${20 + Math.random() * 60}%`,
            animationDuration: `${2 + balloon.delay}s`,
            animationDelay: `${balloon.delay}s`,
          }}
        >
          <Heart className="w-6 h-6" />
        </div>
      ))}

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main Thank You */}
        <div className={`transition-all duration-1000 mb-16 ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative mb-12">
            <h1 className="text-6xl md:text-8xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 mb-8">
              Thank You
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              for being you 💕
            </h2>
            
            {/* Decorative elements around title */}
            <Star className="absolute -top-8 -left-16 w-12 h-12 text-yellow-400 sparkle" />
            <Heart className="absolute -top-4 -right-20 w-10 h-10 text-pink-400 sparkle" style={{ animationDelay: '0.5s' }} />
            <Gift className="absolute -bottom-8 -left-12 w-10 h-10 text-purple-400 sparkle" style={{ animationDelay: '1s' }} />
            <Star className="absolute -bottom-4 -right-16 w-8 h-8 text-blue-400 sparkle" style={{ animationDelay: '1.5s' }} />
          </div>

          {/* Animated message */}
          <div className="bg-gradient-to-br from-pink-500 via-purple-600 to-blue-600 rounded-3xl p-12 shadow-2xl text-white mb-12 pulse-glow">
            <Heart className="w-20 h-20 mx-auto mb-8 animate-pulse" />
            <p className="text-3xl md:text-4xl handwriting leading-relaxed mb-6">
              "Thank you for being such a wonderful person, Sara!"
            </p>
            <p className="text-xl bubbly leading-relaxed opacity-90">
              Your kindness, your smile, your adventurous spirit - 
              everything about you makes this world a more beautiful place.
            </p>
          </div>
        </div>

        {/* Final Note */}
        {showFinalNote && (
          <div className="bounce-in">
            <div className="bg-white/20 backdrop-blur-md rounded-3xl p-10 border border-white/30 mb-12">
              <div className="mb-8">
                <div className="flex justify-center space-x-6 mb-6">
                  <div className="w-16 h-20 bg-gradient-to-b from-red-400 to-red-600 rounded-full relative">
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gray-400"></div>
                  </div>
                  <div className="w-16 h-20 bg-gradient-to-b from-pink-400 to-pink-600 rounded-full relative">
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gray-400"></div>
                  </div>
                  <div className="w-16 h-20 bg-gradient-to-b from-purple-400 to-purple-600 rounded-full relative">
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gray-400"></div>
                  </div>
                </div>
              </div>

              <h3 className="text-3xl font-bold handwriting text-gray-700 mb-6">
                This is just the beginning...
              </h3>
              <p className="text-xl handwriting text-gray-600 leading-relaxed mb-8">
                "This is just the beginning of many stories we'll share ✨"
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl p-6 text-white">
                  <Heart className="w-10 h-10 mb-4 mx-auto" />
                  <p className="handwriting text-lg">More adventures</p>
                </div>
                <div className="bg-gradient-to-br from-purple-400 to-blue-500 rounded-2xl p-6 text-white">
                  <Star className="w-10 h-10 mb-4 mx-auto" />
                  <p className="handwriting text-lg">More memories</p>
                </div>
                <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-6 text-white">
                  <Gift className="w-10 h-10 mb-4 mx-auto" />
                  <p className="handwriting text-lg">More surprises</p>
                </div>
              </div>
            </div>

            {/* Final signature */}
            <div className="bg-gradient-to-r from-yellow-400 to-pink-500 rounded-3xl p-8 shadow-xl text-white">
              <p className="text-2xl handwriting leading-relaxed mb-4">
                Made with ❤️ by someone who's glad to know you
              </p>
              <div className="flex justify-center items-center space-x-4 text-3xl">
                <Heart className="w-8 h-8 animate-pulse" />
                <span className="handwriting">Sara</span>
                <Heart className="w-8 h-8 animate-pulse" />
              </div>
            </div>

            {/* Navigation back to start */}
            <div className="mt-12">
              <button
                onClick={() => setCurrentPage('welcome')}
                className="px-12 py-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold text-xl bubbly hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-purple-300/50"
              >
                Visit Again 🌟
              </button>
            </div>
          </div>
        )}

        {/* Floating thank you messages */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-1/4 left-1/4 text-pink-400/30 handwriting text-2xl animate-bounce" style={{ animationDelay: '1s' }}>
            Thank you Sara! 💕
          </div>
          <div className="absolute top-1/3 right-1/4 text-purple-400/30 handwriting text-xl animate-bounce" style={{ animationDelay: '2s' }}>
            You're amazing! ✨
          </div>
          <div className="absolute bottom-1/3 left-1/3 text-rose-400/30 handwriting text-2xl animate-bounce" style={{ animationDelay: '3s' }}>
            Stay wonderful! 🌸
          </div>
          <div className="absolute bottom-1/4 right-1/3 text-blue-400/30 handwriting text-xl animate-bounce" style={{ animationDelay: '4s' }}>
            Keep shining! ⭐
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoodbyePage;