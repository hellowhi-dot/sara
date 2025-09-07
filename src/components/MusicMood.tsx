import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Heart, Snowflake } from 'lucide-react';

interface MusicMoodProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
  setTheme: (theme: 'snow' | 'hearts') => void;
}

const MusicMood: React.FC<MusicMoodProps> = ({ setCurrentPage, theme, setTheme }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [volume, setVolume] = useState(70);

  const playlist = [
    { title: 'Peaceful Piano', artist: 'Calm Collection', duration: '3:45' },
    { title: 'Soft Dreams', artist: 'Ambient Sounds', duration: '4:12' },
    { title: 'Winter Serenity', artist: "Nature's Symphony", duration: '3:28' },
    { title: 'Gentle Waves', artist: 'Ocean Breeze', duration: '4:01' },
    { title: 'Starlight Melody', artist: 'Cosmic Harmony', duration: '3:33' },
    { title: 'Mountain Air', artist: 'Alpine Sounds', duration: '4:18' },
  ];

  const playPause = () => {
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % playlist.length);
  };

  const prevSong = () => {
    setCurrentSong((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  const selectSong = (index: number) => {
    setCurrentSong(index);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
            Music & Mood 🎵
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Peaceful melodies for Sara's magical moments
          </p>
        </div>

        {/* Theme Selector */}
        <div className="text-center mb-12">
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold bubbly text-gray-700 mb-6">Choose Your Magical Mode</h3>
            <div className="flex justify-center space-x-6">
              <button
                onClick={() => setTheme('snow')}
                className={`group px-8 py-4 rounded-2xl transition-all duration-300 ${
                  theme === 'snow' 
                    ? 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white shadow-xl scale-105' 
                    : 'bg-white/30 text-gray-700 hover:bg-white/50'
                }`}
              >
                <Snowflake className="w-8 h-8 mx-auto mb-2 group-hover:animate-spin" />
                <p className="font-bold bubbly">Snow Mode</p>
                <p className="text-sm opacity-80">❄️ Peaceful winter vibes</p>
              </button>
              
              <button
                onClick={() => setTheme('hearts')}
                className={`group px-8 py-4 rounded-2xl transition-all duration-300 ${
                  theme === 'hearts' 
                    ? 'bg-gradient-to-r from-pink-400 to-rose-500 text-white shadow-xl scale-105' 
                    : 'bg-white/30 text-gray-700 hover:bg-white/50'
                }`}
              >
                <Heart className="w-8 h-8 mx-auto mb-2 group-hover:animate-pulse" />
                <p className="font-bold bubbly">Pink Hearts Mode</p>
                <p className="text-sm opacity-80">💕 Warm loving energy</p>
              </button>
            </div>
          </div>
        </div>

        {/* Music Player */}
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30 mb-12">
          {/* Current Song Display */}
          <div className="text-center mb-8">
            <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${
              theme === 'snow' ? 'from-blue-400 to-cyan-500' : 'from-pink-400 to-rose-500'
            } shadow-xl mb-6 flex items-center justify-center relative overflow-hidden`}>
              <div className={`w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center ${
                isPlaying ? 'animate-spin' : ''
              }`} style={{ animationDuration: '3s' }}>
                <div className="text-2xl">
                  {theme === 'snow' ? '❄️' : '💕'}
                </div>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold bubbly text-gray-800 mb-2">
              {playlist[currentSong].title}
            </h3>
            <p className="text-lg handwriting text-gray-600">
              {playlist[currentSong].artist}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>1:32</span>
              <span>{playlist[currentSong].duration}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className={`bg-gradient-to-r ${
                theme === 'snow' ? 'from-blue-400 to-cyan-500' : 'from-pink-400 to-rose-500'
              } h-2 rounded-full transition-all duration-300`} 
              style={{ width: '35%' }}></div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-6 mb-8">
            <button
              onClick={prevSong}
              className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center hover:bg-white/50 transition-all duration-200"
            >
              <SkipBack className="w-5 h-5 text-gray-700" />
            </button>
            
            <button
              onClick={playPause}
              className={`w-16 h-16 bg-gradient-to-r ${
                theme === 'snow' ? 'from-blue-400 to-cyan-500' : 'from-pink-400 to-rose-500'
              } rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200 text-white`}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            
            <button
              onClick={nextSong}
              className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center hover:bg-white/50 transition-all duration-200"
            >
              <SkipForward className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center justify-center space-x-3">
            <Volume2 className="w-5 h-5 text-gray-600" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              className="w-32 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-sm text-gray-600 w-8">{volume}%</span>
          </div>
        </div>

        {/* Playlist */}
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30 mb-12">
          <h3 className="text-2xl font-bold bubbly text-gray-800 mb-6 text-center">
            Sara's Peaceful Playlist
          </h3>
          
          <div className="space-y-3">
            {playlist.map((song, index) => (
              <button
                key={index}
                onClick={() => selectSong(index)}
                className={`w-full p-4 rounded-2xl transition-all duration-200 text-left hover:scale-102 ${
                  index === currentSong
                    ? `bg-gradient-to-r ${theme === 'snow' ? 'from-blue-400 to-cyan-500' : 'from-pink-400 to-rose-500'} text-white shadow-lg`
                    : 'bg-white/30 text-gray-700 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold bubbly">{song.title}</h4>
                    <p className="text-sm opacity-80 handwriting">{song.artist}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm opacity-80">{song.duration}</span>
                    {index === currentSong && isPlaying && (
                      <div className="flex space-x-1">
                        <div className="w-1 h-4 bg-white rounded animate-pulse" style={{ animationDelay: '0s' }}></div>
                        <div className="w-1 h-4 bg-white rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-1 h-4 bg-white rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Mood Message */}
        <div className="text-center p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl border border-white/30 mb-12">
          <p className="text-2xl handwriting text-gray-700 leading-relaxed">
            "Let the gentle melodies carry away your worries and fill your heart with peace, dear Sara 🎶✨"
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('wishes')}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-300/50"
          >
            Daily Wishes ✨
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicMood;