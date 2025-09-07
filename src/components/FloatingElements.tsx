import React, { useEffect, useState } from 'react';

interface FloatingElementsProps {
  theme: 'snow' | 'hearts';
}

const FloatingElements: React.FC<FloatingElementsProps> = ({ theme }) => {
  const [elements, setElements] = useState<Array<{
    id: number;
    left: number;
    size: number;
    duration: number;
    delay: number;
  }>>([]);

  useEffect(() => {
    const newElements = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 0.8 + Math.random() * 0.7, // 0.8 to 1.5
      duration: 8 + Math.random() * 8, // 8 to 16 seconds
      delay: Math.random() * 10, // 0 to 10 seconds
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <div
          key={element.id}
          className={`absolute text-opacity-60 ${
            theme === 'snow' ? 'snowflake' : 'heart-fall'
          }`}
          style={{
            left: `${element.left}%`,
            fontSize: `${element.size}rem`,
            animationDuration: `${element.duration}s`,
            animationDelay: `${element.delay}s`,
            color: theme === 'snow' ? '#87CEEB' : '#FFB6C1',
          }}
        >
          {theme === 'snow' ? '❄️' : '💕'}
        </div>
      ))}
    </div>
  );
};

export default FloatingElements;