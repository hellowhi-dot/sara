import React, { useState } from 'react';
import { Play, RotateCcw, Trophy, Heart } from 'lucide-react';

interface FunGamesProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const FunGames: React.FC<FunGamesProps> = ({ setCurrentPage }) => {
  const [currentGame, setCurrentGame] = useState<'wheel' | 'quiz' | null>(null);
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState<string | null>(null);
  const [quizQuestion, setQuizQuestion] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const wheelItems = [
    { name: 'Chocolate', emoji: '🍫', color: 'from-amber-400 to-orange-500' },
    { name: 'Snow', emoji: '❄️', color: 'from-blue-400 to-cyan-500' },
    { name: 'Adventure', emoji: '🏔️', color: 'from-green-400 to-emerald-500' },
    { name: 'Marine Drive', emoji: '🌊', color: 'from-purple-400 to-violet-500' },
  ];

  const quizQuestions = [
    {
      question: "What's Sara's favorite food?",
      options: ['Pizza', 'Biryani Mandi', 'Pasta', 'Burgers'],
      correct: 1,
      emoji: '🍲',
    },
    {
      question: "When is Sara's birthday?",
      options: ['8th February', '9th February', '10th February', '7th February'],
      correct: 1,
      emoji: '🎂',
    },
    {
      question: "What does Sara love most in nature?",
      options: ['Rain', 'Snow', 'Sunshine', 'Wind'],
      correct: 1,
      emoji: '❄️',
    },
    {
      question: "Which place is special to Sara in Raipur?",
      options: ['City Center', 'Marine Drive', 'Mall', 'Park'],
      correct: 1,
      emoji: '🌆',
    },
    {
      question: "Sara's dream destinations include:",
      options: ['Kashmir & Switzerland', 'Paris & London', 'Tokyo & Seoul', 'Dubai & Singapore'],
      correct: 0,
      emoji: '🌍',
    },
  ];

  const spinWheel = () => {
    if (wheelSpinning) return;
    
    setWheelSpinning(true);
    setWheelResult(null);
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * wheelItems.length);
      setWheelResult(wheelItems[randomIndex].name);
      setWheelSpinning(false);
    }, 3000);
  };

  const resetWheel = () => {
    setWheelResult(null);
    setWheelSpinning(false);
  };

  const answerQuiz = (selectedOption: number) => {
    if (selectedOption === quizQuestions[quizQuestion].correct) {
      setQuizScore(prev => prev + 1);
    }
    
    if (quizQuestion < quizQuestions.length - 1) {
      setQuizQuestion(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setQuizQuestion(0);
    setQuizScore(0);
    setQuizCompleted(false);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
            Fun Games! 🎮
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Let's have some fun with games about you, Sara!
          </p>
        </div>

        {/* Game Selection */}
        {!currentGame && (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Wheel of Favorites */}
            <div
              onClick={() => setCurrentGame('wheel')}
              className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-8 shadow-xl hover-lift cursor-pointer text-white text-center"
            >
              <div className="text-6xl mb-6">🎡</div>
              <h3 className="text-3xl font-bold bubbly mb-4">Wheel of Favorites</h3>
              <p className="text-lg handwriting">Spin the wheel and discover Sara's favorites!</p>
            </div>

            {/* Quiz About Sara */}
            <div
              onClick={() => setCurrentGame('quiz')}
              className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl p-8 shadow-xl hover-lift cursor-pointer text-white text-center"
            >
              <div className="text-6xl mb-6">❓</div>
              <h3 className="text-3xl font-bold bubbly mb-4">Quiz About Sara</h3>
              <p className="text-lg handwriting">Test your knowledge about wonderful Sara!</p>
            </div>
          </div>
        )}

        {/* Wheel Game */}
        {currentGame === 'wheel' && (
          <div className="text-center">
            <button
              onClick={() => setCurrentGame(null)}
              className="mb-8 px-6 py-3 bg-gray-500 text-white rounded-full bubbly hover:bg-gray-600 transition-colors duration-200"
            >
              ← Back to Games
            </button>

            <div className="bg-white rounded-3xl p-8 shadow-xl mb-8">
              <h2 className="text-4xl font-bold handwriting text-gray-800 mb-8">
                Wheel of Favorites 🎡
              </h2>

              {/* Wheel */}
              <div className="relative w-80 h-80 mx-auto mb-8">
                <div className={`w-full h-full rounded-full border-8 border-gray-300 relative overflow-hidden ${wheelSpinning ? 'spin-wheel' : ''}`}>
                  {wheelItems.map((item, index) => (
                    <div
                      key={index}
                      className={`absolute w-1/2 h-1/2 bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold text-lg`}
                      style={{
                        transformOrigin: 'right bottom',
                        transform: `rotate(${index * 90}deg)`,
                        clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                      }}
                    >
                      <div className="transform -rotate-45 text-center">
                        <div className="text-2xl mb-1">{item.emoji}</div>
                        <div className="text-sm">{item.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Arrow pointer */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-red-500"></div>
                </div>
              </div>

              {/* Spin Button */}
              <div className="flex justify-center space-x-4 mb-8">
                <button
                  onClick={spinWheel}
                  disabled={wheelSpinning}
                  className={`px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold bubbly shadow-lg transition-all duration-300 ${
                    wheelSpinning ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'
                  }`}
                >
                  <Play className="w-6 h-6 inline-block mr-2" />
                  {wheelSpinning ? 'Spinning...' : 'Spin the Wheel!'}
                </button>
                
                {wheelResult && (
                  <button
                    onClick={resetWheel}
                    className="px-6 py-4 bg-gray-500 text-white rounded-full font-bold bubbly hover:bg-gray-600 transition-colors duration-200"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Result */}
              {wheelResult && (
                <div className="bounce-in bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
                  <h3 className="text-2xl font-bold bubbly mb-2">Result:</h3>
                  <p className="text-3xl handwriting">{wheelResult}! 🎉</p>
                  <p className="text-lg mt-2">One of Sara's wonderful favorites!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quiz Game */}
        {currentGame === 'quiz' && (
          <div className="text-center">
            <button
              onClick={() => setCurrentGame(null)}
              className="mb-8 px-6 py-3 bg-gray-500 text-white rounded-full bubbly hover:bg-gray-600 transition-colors duration-200"
            >
              ← Back to Games
            </button>

            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h2 className="text-4xl font-bold handwriting text-gray-800 mb-8">
                Quiz About Sara ❓
              </h2>

              {!quizCompleted ? (
                <>
                  {/* Progress */}
                  <div className="mb-8">
                    <p className="text-lg bubbly text-gray-600">
                      Question {quizQuestion + 1} of {quizQuestions.length}
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((quizQuestion + 1) / quizQuestions.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question */}
                  <div className="mb-8">
                    <div className="text-6xl mb-4">{quizQuestions[quizQuestion].emoji}</div>
                    <h3 className="text-2xl font-bold bubbly text-gray-800 mb-6">
                      {quizQuestions[quizQuestion].question}
                    </h3>

                    {/* Options */}
                    <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
                      {quizQuestions[quizQuestion].options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => answerQuiz(index)}
                          className="px-6 py-3 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-full font-bold bubbly hover:scale-105 transition-all duration-200"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* Quiz Results */
                <div className="bounce-in">
                  <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold bubbly text-gray-800 mb-4">Quiz Complete! 🎉</h3>
                  <div className="text-6xl mb-4">
                    {quizScore === quizQuestions.length ? '🌟' : quizScore >= 3 ? '💖' : '🌸'}
                  </div>
                  <p className="text-2xl handwriting text-gray-700 mb-6">
                    You scored {quizScore} out of {quizQuestions.length}!
                  </p>
                  <p className="text-lg bubbly text-gray-600 mb-8">
                    {quizScore === quizQuestions.length 
                      ? "Perfect! You know Sara so well! 🌟" 
                      : quizScore >= 3 
                        ? "Great job! You really care about Sara! 💖"
                        : "Keep learning about wonderful Sara! 🌸"}
                  </p>
                  
                  <button
                    onClick={resetQuiz}
                    className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300"
                  >
                    <RotateCcw className="w-5 h-5 inline-block mr-2" />
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        {!currentGame && (
          <div className="flex justify-center">
            <button
              onClick={() => setCurrentPage('letter')}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-300/50"
            >
              Personal Letter 💌
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FunGames;