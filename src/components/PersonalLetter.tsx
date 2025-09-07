import React, { useState, useEffect } from 'react';
import { Heart, Feather } from 'lucide-react';

interface PersonalLetterProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const PersonalLetter: React.FC<PersonalLetterProps> = ({ setCurrentPage }) => {
  const [showContent, setShowContent] = useState(false);
  const [currentParagraph, setCurrentParagraph] = useState(0);

  const letterContent = [
    "Dear Sara,",
    "As I sit down to write this letter, my heart is filled with so many wonderful thoughts about you. You are truly one of the most amazing people I have ever had the privilege to know.",
    "From our very first meeting at the swimming pool - yes, that awkward but sweet beginning - to our conversations over Instagram, every moment has been a treasure. You have this incredible way of making even the simplest moments feel magical.",
    "Your love for snow reminds me of how pure and beautiful your heart is. Just like each snowflake is unique and special, you bring something extraordinary to this world that no one else can.",
    "When I think of Marine Drive in Raipur, I think of you - peaceful, serene, and absolutely beautiful. Your favorite Biryani Mandi meals, your excitement about Kashmir and Switzerland, your birthday on February 9th - all these little details make you wonderfully, uniquely you.",
    "I admire your adventurous spirit, Sara. The way you dream about bungee jumping and exploring new places shows me just how brave and full of life you are. The world is waiting for someone as special as you to discover all its wonders.",
    "You're not just adorable - though you absolutely are - you're also kind, genuine, and have this amazing ability to make people feel comfortable and happy. That's a rare gift, and you carry it so naturally.",
    "I feel incredibly lucky to have met you, to have shared those moments with you, and to call you a friend. This little website is my way of celebrating everything that makes you special, because the world needs to know how wonderful Sara is.",
    "Keep being your amazing self. Keep dreaming big. Keep spreading that beautiful smile of yours. And always remember that somewhere, someone thinks you're absolutely incredible just the way you are.",
    "With all my love and best wishes for your adventures ahead,",
    "Someone who's truly glad to know you ❤️"
  ];

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500);
  }, []);

  useEffect(() => {
    if (showContent && currentParagraph < letterContent.length) {
      const timer = setTimeout(() => {
        setCurrentParagraph(prev => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showContent, currentParagraph, letterContent.length]);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6">
            A Letter for Sara 💌
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Heartfelt words written just for you
          </p>
        </div>

        {/* Letter Container */}
        <div className="relative">
          {/* Paper texture background */}
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl shadow-2xl p-12 border border-amber-200 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-6 left-6 opacity-20">
              <Feather className="w-12 h-12 text-amber-600" />
            </div>
            <div className="absolute top-6 right-6 opacity-20">
              <Heart className="w-10 h-10 text-pink-400" />
            </div>
            <div className="absolute bottom-6 left-6 opacity-20">
              <Heart className="w-8 h-8 text-rose-400" />
            </div>
            <div className="absolute bottom-6 right-6 opacity-20">
              <Feather className="w-10 h-10 text-amber-600 transform rotate-180" />
            </div>

            {/* Paper lines */}
            <div className="absolute inset-0 opacity-5">
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={i}
                  className="border-b border-blue-300"
                  style={{ top: `${60 + i * 30}px`, position: 'absolute', width: '100%' }}
                ></div>
              ))}
            </div>

            {/* Letter content */}
            <div className="relative z-10">
              {letterContent.slice(0, currentParagraph + 1).map((paragraph, index) => (
                <div
                  key={index}
                  className={`mb-6 transition-all duration-1000 ${
                    index === currentParagraph ? 'animate-fadeInUp opacity-100' : 'opacity-100'
                  }`}
                >
                  <p className={`${
                    index === 0 || index === letterContent.length - 2 || index === letterContent.length - 1
                      ? 'text-2xl font-bold text-center' 
                      : 'text-lg'
                  } ${
                    index === 0 ? 'text-purple-600 mb-8' : 
                    index === letterContent.length - 2 ? 'text-purple-600 mt-8' :
                    index === letterContent.length - 1 ? 'text-pink-600 handwriting text-xl' :
                    'text-gray-700'
                  } handwriting leading-relaxed ${
                    index === currentParagraph ? 'typewriter' : ''
                  }`}>
                    {paragraph}
                  </p>
                </div>
              ))}

              {/* Reading indicator */}
              {currentParagraph < letterContent.length - 1 && showContent && (
                <div className="text-center mt-8">
                  <div className="flex justify-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-2 bubbly">Reading...</p>
                </div>
              )}
            </div>

            {/* Decorative border */}
            <div className="absolute inset-4 border-2 border-amber-300 rounded-2xl opacity-30 pointer-events-none"></div>
          </div>

          {/* Letter shadow */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-yellow-200 rounded-3xl transform translate-x-2 translate-y-2 -z-10 opacity-30"></div>
        </div>

        {/* Navigation */}
        {currentParagraph >= letterContent.length - 1 && (
          <div className="flex justify-center mt-12 bounce-in">
            <button
              onClick={() => setCurrentPage('music')}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-300/50"
            >
              Music & Mood 🎵
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalLetter;