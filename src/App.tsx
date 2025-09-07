import React, { useState, useEffect } from 'react';
import { Heart, Snowflake, Star, MapPin, Camera, Gift, Music, Sparkles } from 'lucide-react';
import WelcomePage from './components/WelcomePage';
import AboutSara from './components/AboutSara';
import OurStory from './components/OurStory';
import AdventureDreams from './components/AdventureDreams';
import PhotoGallery from './components/PhotoGallery';
import InteractiveSurprise from './components/InteractiveSurprise';
import FunGames from './components/FunGames';
import PersonalLetter from './components/PersonalLetter';
import MusicMood from './components/MusicMood';
import WishGenerator from './components/WishGenerator';
import GoodbyePage from './components/GoodbyePage';
import Navigation from './components/Navigation';
import FloatingElements from './components/FloatingElements';
import './animations.css';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [theme, setTheme] = useState<'snow' | 'hearts'>('hearts');
  const [showFloatingElements, setShowFloatingElements] = useState(true);

  const pages = [
    { id: 'welcome', title: 'Welcome', icon: Heart, component: WelcomePage },
    { id: 'about', title: 'About Sara', icon: Star, component: AboutSara },
    { id: 'story', title: 'Our Story', icon: Sparkles, component: OurStory },
    { id: 'adventure', title: 'Adventure Dreams', icon: MapPin, component: AdventureDreams },
    { id: 'gallery', title: 'Photo Gallery', icon: Camera, component: PhotoGallery },
    { id: 'surprise', title: 'Surprise', icon: Gift, component: InteractiveSurprise },
    { id: 'games', title: 'Fun Games', icon: Star, component: FunGames },
    { id: 'letter', title: 'Personal Letter', icon: Heart, component: PersonalLetter },
    { id: 'music', title: 'Music & Mood', icon: Music, component: MusicMood },
    { id: 'wishes', title: 'Wish Generator', icon: Sparkles, component: WishGenerator },
    { id: 'goodbye', title: 'Thank You', icon: Heart, component: GoodbyePage },
  ];

  const currentPageData = pages.find(page => page.id === currentPage);
  const CurrentComponent = currentPageData?.component || WelcomePage;

  const getBackgroundClass = () => {
    if (theme === 'snow') {
      return 'bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100';
    }
    return 'bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100';
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 ${getBackgroundClass()}`}>
      {showFloatingElements && <FloatingElements theme={theme} />}
      
      {currentPage !== 'welcome' && (
        <Navigation 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          pages={pages}
          theme={theme}
          setTheme={setTheme}
        />
      )}

      <main className="relative z-10">
        <CurrentComponent 
          setCurrentPage={setCurrentPage}
          theme={theme}
          setTheme={setTheme}
        />
      </main>
    </div>
  );
}

export default App;