import React, { useState, useEffect } from 'react';
import { Gift, Snowflake, Heart, Star, Sparkles } from 'lucide-react';

interface InteractiveSurpriseProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
  setTheme: (theme: 'snow' | 'hearts') => void;
}

const InteractiveSurprise: React.FC<InteractiveSurpriseProps> = ({ setCurrentPage, theme, setTheme }) => {
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [snowflakes, setSnowflakes] = useState<Array<{
    id: number;
    left: number;
    delay: number;
    message?: string;
    clicked: boolean;
  }>>([]);
  const [easterEggRevealed, setEasterEggRevealed] = useState<number | null>(null);

  const compliments = [
    "Sara, you're the cutest person I know 💖",
    "Your smile lights up the world ✨",
    "You're absolutely adorable 🌸",
    "You make everything better 💕",
    "You're pure magic ⭐",
    "Your kindness is beautiful 🌺",
  ];

  const revealSurprise = () => {
    setSurpriseRevealed(true);
    setTheme('snow');
    
    // Create magical snowflakes
    const newSnowflakes = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      message: i < 6 ? compliments[i] : undefined,
      clicked: false,
    }));
    setSnowflakes(newSnowflakes);
  };

  const handleSnowflakeClick = (id: number, message?: string) => {
    if (message && !snowflakes[id].clicked) {
      setEasterEggRevealed(id);
      setSnowflakes(prev => prev.map(s => 
        s.id === id ? { ...s, clicked: true } : s
      ));
      
      setTimeout(() => setEasterEggRevealed(null), 3000);
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Animated snowflakes */}
      {surpriseRevealed && snowflakes.map(snowflake => (
        <div
          key={snowflake.id}
          className={`snowflake text-2xl ${snowflake.message ? 'cursor-pointer hover:scale-125' : 'cursor-default'} transition-transform duration-200`}
          style={{
            left: `${snowflake.left}%`,
            animationDuration: `${8 + Math.random() * 4}s`,
            animationDelay: `${snowflake.delay}s`,
            color: snowflake.clicked ? '#ff69b4' : '#87ceeb',
          }}
          onClick={() => handleSnowflakeClick(snowflake.id, snowflake.message)}
        >
          {snowflake.message ? '❄️' : '⭐'}
        </div>
      ))}

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6">
            Interactive Surprise 🎁
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Click the button below for a magical surprise!
          </p>
        </div>

        {/* Surprise Button */}
        {!surpriseRevealed ? (
          <div className="text-center mb-16">
            <button
              onClick={revealSurprise}
              className="group relative px-16 py-8 text-3xl font-bold text-white bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full shadow-2xl hover:shadow-pink-300/50 transition-all duration-500 hover:scale-110 magical-glow bubbly pulse-glow"
            >
              <span className="relative z-10 flex items-center gap-4">
                Click for a Surprise 💕
                <Gift className="w-8 h-8 group-hover:animate-bounce" />
              </span>
              
              {/* Sparkles around button */}
              <Sparkles className="absolute -top-6 -left-6 w-8 h-8 text-yellow-400 sparkle" />
              <Star className="absolute -top-4 -right-8 w-6 h-6 text-pink-400 sparkle" style={{ animationDelay: '0.5s' }} />
              <Heart className="absolute -bottom-6 -left-4 w-6 h-6 text-red-400 sparkle" style={{ animationDelay: '1s' }} />
              <Sparkles className="absolute -bottom-4 -right-6 w-8 h-8 text-blue-400 sparkle" style={{ animationDelay: '1.5s' }} />
            </button>
          </div>
        ) : (
          <div className="bounce-in text-center mb-16">
            {/* Surprise Message */}
            <div className="bg-gradient-to-br from-blue-400 to-purple-600 rounded-3xl p-8 shadow-2xl text-white mb-8">
              <Snowflake className="w-16 h-16 mx-auto mb-6 animate-spin" style={{ animationDuration: '6s' }} />
              <h2 className="text-4xl md:text-5xl font-bold handwriting mb-6">
                ❄️✨ Magical Snowfall ✨❄️
              </h2>
              <p className="text-2xl handwriting leading-relaxed">
                Snowflakes of happiness always surround you, Sara!
              </p>
            </div>

            {/* Easter Egg Instructions */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 mb-8">
              <p className="text-lg bubbly text-gray-700">
                ✨ Hidden Easter Egg: Click on the special snowflakes to reveal secret compliments! ✨
              </p>
            </div>
          </div>
        )}

        {/* Easter Egg Reveal */}
        {easterEggRevealed !== null && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bounce-in bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl p-8 shadow-2xl text-white max-w-md mx-4">
              <Heart className="w-12 h-12 mx-auto mb-4 text-pink-200" />
              <p className="text-2xl handwriting text-center leading-relaxed">
                {snowflakes[easterEggRevealed]?.message}
              </p>
              <div className="flex justify-center mt-4 space-x-2">
                <div className="w-3 h-3 bg-pink-200 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-pink-200 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-3 h-3 bg-pink-200 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Theme Toggle */}
        {surpriseRevealed && (
          <div className="text-center mb-12">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
              <p className="text-lg bubbly text-gray-700 mb-4">Choose your magical theme:</p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setTheme('snow')}
                  className={`px-6 py-3 rounded-full bubbly font-bold transition-all duration-300 ${
                    theme === 'snow' 
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                      : 'bg-white/30 text-gray-700 hover:bg-white/50'
                  }`}
                >
                  Snow Mode ❄️
                </button>
                <button
                  onClick={() => setTheme('hearts')}
                  className={`px-6 py-3 rounded-full bubbly font-bold transition-all duration-300 ${
                    theme === 'hearts' 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg' 
                      : 'bg-white/30 text-gray-700 hover:bg-white/50'
                  }`}
                >
                  Pink Hearts Mode 💕
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('games')}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-300/50"
          >
            Fun Games! 🎮
          </button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveSurprise;