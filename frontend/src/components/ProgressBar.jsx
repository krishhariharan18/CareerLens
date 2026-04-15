import React from 'react';

export default function ProgressBar({ percent }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 mt-7 overflow-hidden">
      <div
        className="bg-gradient-to-r from-primary to-cyan h-2 rounded-full transition-all duration-300 ease-linear"
        style={{ width: `${percent}%` }}
      ></div>
    </div>
  );
}
