import React from 'react';

export const Logo = ({ className = "w-10 h-10", color = "currentColor" }: { className?: string, color?: string }) => {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="3" />
      {/* Stylized Tulip */}
      <path d="M50 15 C30 30, 25 60, 50 85 C75 60, 70 30, 50 15 Z" stroke={color} strokeWidth="3" fill="none" />
      <path d="M50 15 C40 40, 40 70, 50 85" stroke={color} strokeWidth="3" fill="none" />
      <path d="M50 15 C60 40, 60 70, 50 85" stroke={color} strokeWidth="3" fill="none" />
      <path d="M25 45 C35 65, 45 75, 50 85" stroke={color} strokeWidth="3" fill="none" />
      <path d="M75 45 C65 65, 55 75, 50 85" stroke={color} strokeWidth="3" fill="none" />
    </svg>
  );
};
