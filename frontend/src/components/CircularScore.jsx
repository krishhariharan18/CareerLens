import React, { useEffect, useState } from 'react';

export default function CircularScore({ score }) {
  const [offset, setOffset] = useState(0);
  const size = 140;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    // Animate from 0 to score
    const targetOffset = circumference - (score / 100) * circumference;
    // Initial state is full circumference (0 score)
    setOffset(circumference);
    
    const timeout = setTimeout(() => {
      setOffset(targetOffset);
    }, 100);
    
    return () => clearTimeout(timeout);
  }, [score, circumference]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6C63FF" />
            <stop offset="100%" stopColor="#00BFFF" />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-[32px] font-bold text-gray-900">{score}</span>
      </div>
    </div>
  );
}
