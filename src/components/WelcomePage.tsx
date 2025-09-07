import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

interface WelcomePageProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
  setTheme: (theme: 'snow' | 'hearts') => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ setCurrentPage }) => {
  const [showContent, setShowContent] = useState(false);
  const [balloons, setBalloons] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500);
    
    // Create floating balloons
    const newBalloons = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated balloons */}
      {balloons.map(balloon => (
        <div
          key={balloon.id}
          className="absolute float-animation opacity-60"
          style={{
            left: `${balloon.left}%`,
            top: `${20 + Math.random() * 60}%`,
            animationDelay: `${balloon.delay}s`,
          }}
        >
          <div className="w-8 h-10 bg-gradient-to-b from-pink-300 to-pink-500 rounded-full relative">
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-400"></div>
          </div>
        </div>
      ))}

      <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${
        showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        {/* Main Title */}
        <div className="relative mb-8">
          <h1 className="text-5xl md:text-7xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mb-4">
            Welcome to Sara's
          </h1>
          <h1 className="text-6xl md:text-8xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500">
            Magical World 💖
          </h1>
          
          {/* Floating sparkles around title */}
          <Sparkles className="absolute -top-4 -left-8 w-8 h-8 text-pink-400 sparkle" style={{ animationDelay: '0s' }} />
          <Star className="absolute -top-2 -right-12 w-6 h-6 text-purple-400 sparkle" style={{ animationDelay: '0.5s' }} />
          <Heart className="absolute -bottom-4 left-16 w-6 h-6 text-rose-400 sparkle" style={{ animationDelay: '1s' }} />
          <Sparkles className="absolute -bottom-2 -right-8 w-8 h-8 text-blue-400 sparkle" style={{ animationDelay: '1.5s' }} />
        </div>

        {/* Greeting Message */}
        <div className="mb-12 p-8 bg-white/20 backdrop-blur-md rounded-3xl border border-white/30 hover-lift">
          <p className="text-xl md:text-2xl handwriting text-gray-700 leading-relaxed">
            Hi Sara, this little space is just for you 🌸
          </p>
          <p className="text-lg md:text-xl bubbly text-gray-600 mt-4">
            A magical journey awaits with all your favorite things!
          </p>
        </div>

        {/* Enter Button */}
        <button
          onClick={() => setCurrentPage('about')}
          className="group relative px-12 py-6 text-2xl font-bold text-white bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full shadow-2xl hover:shadow-pink-300/50 transition-all duration-300 hover:scale-110 magical-glow bubbly"
        >
          <span className="relative z-10 flex items-center gap-3">
            Enter My World
            <Heart className="w-6 h-6 group-hover:animate-pulse" />
          </span>
          
          {/* Button glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-30 blur transition-opacity duration-300"></div>
        </button>

        {/* Subtitle */}
        <p className="mt-8 text-gray-600 handwriting text-lg opacity-75">
          Made with ❤️ by Chotu for the most wonderful person
        </p>
      </div>
    </div>
  );
};

export default WelcomePage;