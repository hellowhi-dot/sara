import React, { useState } from 'react';
import { Star, RefreshCw, Heart, Sparkles, Gift } from 'lucide-react';

interface WishGeneratorProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const WishGenerator: React.FC<WishGeneratorProps> = ({ setCurrentPage }) => {
  const [currentWish, setCurrentWish] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [wishHistory, setWishHistory] = useState<string[]>([]);

  const wishes = [
    "Sara, may your day be as sweet as chocolate 🍫",
    "Sara, may happiness snow on you ❄️",
    "Sara, keep shining like the stars ✨",
    "May your adventures be as beautiful as Kashmir mountains 🏔️",
    "Sara, may every moment bring you closer to your dreams 💫",
    "Like snowflakes, may unique joys find you today ❄️",
    "Sara, may your smile light up someone else's world 😊",
    "May Marine Drive sunsets remind you how special you are 🌅",
    "Sara, may Switzerland's magic reach you wherever you are 🇨🇭",
    "Like Biryani Mandi, may life serve you the best flavors 🍲",
    "Sara, may your birthday month bring year-round celebration 🎂",
    "May swimming pool memories remind you of brave new beginnings 🏊‍♀️",
    "Sara, may Instagram conversations turn into real-world adventures 📱",
    "Like Onam Sadya, may abundance fill your plate of life 🍛",
    "Sara, may every hostel drop-off lead to pickup of dreams 🚗",
    "May your heart be as pure as fresh snowfall ❄️",
    "Sara, may bungee jumping courage flow through your veins 🪂",
    "Like morning dew, may freshness touch your soul today 🌸",
    "Sara, may chocolate sweetness dissolve all your worries 🍫",
    "May mountain air fill your lungs with possibility 🏔️"
  ];

  const generateWish = () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    
    // Find unused wishes
    const unusedWishes = wishes.filter(wish => !wishHistory.includes(wish));
    const availableWishes = unusedWishes.length > 0 ? unusedWishes : wishes;
    
    setTimeout(() => {
      const randomWish = availableWishes[Math.floor(Math.random() * availableWishes.length)];
      setCurrentWish(randomWish);
      setWishHistory(prev => {
        const newHistory = [...prev, randomWish];
        // Keep only last 10 wishes in history
        return newHistory.slice(-10);
      });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-pink-500 mb-6">
            Daily Wishes for Sara ✨
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Every day deserves a special wish just for you!
          </p>
        </div>

        {/* Wish Generator */}
        <div className="text-center mb-16">
          {/* Magic Circle */}
          <div className="relative mb-12">
            <div className={`w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-yellow-400 shadow-2xl flex items-center justify-center relative overflow-hidden ${
              isGenerating ? 'animate-pulse' : ''
            }`}>
              {/* Sparkle effects */}
              <div className="absolute inset-4 rounded-full border-2 border-white/30 animate-spin" style={{ animationDuration: '8s' }}>
                <Star className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 text-white" />
                <Heart className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-4 h-4 text-white" />
                <Sparkles className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 text-white" />
                <Gift className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-4 h-4 text-white" />
              </div>
              
              {/* Center content */}
              <div className="relative z-10 text-center text-white p-8">
                {!currentWish && !isGenerating && (
                  <>
                    <Star className="w-16 h-16 mx-auto mb-4" />
                    <p className="text-xl handwriting">Click below for your daily wish!</p>
                  </>
                )}
                
                {isGenerating && (
                  <>
                    <div className="w-16 h-16 mx-auto mb-4 relative">
                      <Sparkles className="w-16 h-16 animate-spin" />
                    </div>
                    <p className="text-xl handwriting">Generating magical wish...</p>
                    <div className="flex justify-center mt-4 space-x-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Generated Wish Display */}
          {currentWish && !isGenerating && (
            <div className="bounce-in mb-12">
              <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-3xl p-8 shadow-2xl text-white max-w-2xl mx-auto">
                <Sparkles className="w-12 h-12 mx-auto mb-6 animate-pulse" />
                <h3 className="text-2xl font-bold bubbly mb-4">Today's Wish for You:</h3>
                <p className="text-2xl handwriting leading-relaxed text-center">
                  {currentWish}
                </p>
                <div className="flex justify-center mt-6 space-x-3">
                  <Heart className="w-6 h-6 text-pink-200 animate-pulse" />
                  <Star className="w-6 h-6 text-yellow-200 animate-pulse" style={{ animationDelay: '0.5s' }} />
                  <Heart className="w-6 h-6 text-pink-200 animate-pulse" style={{ animationDelay: '1s' }} />
                </div>
              </div>
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={generateWish}
            disabled={isGenerating}
            className={`px-12 py-6 text-2xl font-bold text-white bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 rounded-full shadow-2xl transition-all duration-300 bubbly ${
              isGenerating 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:scale-110 hover:shadow-pink-300/50 magical-glow'
            }`}
          >
            <div className="flex items-center gap-3">
              {isGenerating ? (
                <>
                  <RefreshCw className="w-6 h-6 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Star className="w-6 h-6" />
                  {currentWish ? 'Get Another Wish' : 'Click for Today\'s Wish'} 🌸
                </>
              )}
            </div>
          </button>
        </div>

        {/* Wish Collection */}
        {wishHistory.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold handwriting text-center text-gray-700 mb-8">
              Your Recent Wishes Collection 📚
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wishHistory.slice(-6).reverse().map((wish, index) => (
                <div
                  key={index}
                  className="bg-white/30 backdrop-blur-sm rounded-2xl p-4 border border-white/40 hover-lift"
                >
                  <p className="handwriting text-gray-700 text-center leading-relaxed">
                    {wish}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Special Message */}
        <div className="text-center p-8 bg-gradient-to-r from-yellow-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl border border-white/30 mb-12">
          <Gift className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <p className="text-2xl handwriting text-gray-700 leading-relaxed">
            "Every wish is a little prayer for your happiness, Sara. May these magical words 
            bring smiles to your beautiful heart! 💕"
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('goodbye')}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-300/50"
          >
            Thank You Message 💖
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishGenerator;