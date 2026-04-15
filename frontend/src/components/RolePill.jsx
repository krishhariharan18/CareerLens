import React from 'react';

export default function RolePill({ role, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-[18px] py-[8px] rounded-full text-[14px] transition-all border ${
        selected
          ? 'bg-primary/10 border-primary text-primary'
          : 'bg-white border-gray-300 text-gray-700 hover:border-primary/50'
      }`}
    >
      {role}
    </button>
  );
}
