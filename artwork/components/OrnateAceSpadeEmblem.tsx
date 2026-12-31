import React from "react";

interface SpadeEmblemProps {
  className?: string;
  size?: number;
}

export const OrnateAceSpadeEmblem: React.FC<SpadeEmblemProps> = ({ className = "", size = 120 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Rich Gold Gradient */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="25%" stopColor="#E5B94E" />
          <stop offset="50%" stopColor="#C49129" />
          <stop offset="75%" stopColor="#F9D776" />
          <stop offset="100%" stopColor="#AA7818" />
        </linearGradient>

        {/* Deep Gold Stroke Gradient */}
        <linearGradient id="goldStroke" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FDF0A6" />
          <stop offset="50%" stopColor="#D8A033" />
          <stop offset="100%" stopColor="#FFEAA7" />
        </linearGradient>

        {/* Glow Filter */}
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Main Spade Outer Silhouette Outline with Filigree Border */}
      <path
        d="M 100 22
           C 114 55, 168 95, 168 132
           C 168 158, 144 172, 118 162
           C 111 159, 106 153, 103 148
           L 106 178
           C 116 179, 126 182, 130 185
           L 70 185
           C 74 182, 84 179, 94 178
           L 97 148
           C 94 153, 89 159, 82 162
           C 56 172, 32 158, 32 132
           C 32 95, 86 55, 100 22 Z"
        fill="#08080c"
        stroke="url(#goldGradient)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Inner Inset Spade Border */}
      <path
        d="M 100 32
           C 112 60, 158 96, 158 129
           C 158 150, 138 162, 116 153
           C 107 149, 102 142, 100 137
           C 98 142, 93 149, 84 153
           C 62 162, 42 150, 42 129
           C 42 96, 88 60, 100 32 Z"
        fill="none"
        stroke="url(#goldStroke)"
        strokeWidth="1.5"
        strokeDasharray="2.5 1.5"
        opacity="0.85"
      />

      {/* Intricate Baroque / Victorian Filigree Engravings */}
      {/* Center Heart-shaped Scroll */}
      <path
        d="M 100 58
           C 107 72, 134 94, 134 116
           C 134 130, 122 138, 109 131
           C 103 128, 101 122, 100 118
           C 99 122, 97 128, 91 131
           C 78 138, 66 130, 66 116
           C 66 94, 93 72, 100 58 Z"
        fill="url(#goldGradient)"
        fillOpacity="0.22"
        stroke="url(#goldGradient)"
        strokeWidth="1.5"
      />

      {/* Center Royal Fleur / Crown Scroll Motif */}
      <path
        d="M 100 70
           C 102 82, 114 96, 120 102
           C 112 104, 106 100, 100 92
           C 94 100, 88 104, 80 102
           C 86 96, 98 82, 100 70 Z"
        fill="url(#goldGradient)"
        stroke="url(#goldStroke)"
        strokeWidth="1.2"
      />

      {/* Left Acanthus Flourish Curl */}
      <path
        d="M 80 120
           C 74 126, 68 128, 60 124
           C 54 120, 56 112, 62 108
           C 70 103, 82 109, 86 117
           C 82 122, 72 128, 68 118
           C 65 112, 72 110, 75 113"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Right Acanthus Flourish Curl */}
      <path
        d="M 120 120
           C 126 126, 132 128, 140 124
           C 146 120, 144 112, 138 108
           C 130 103, 118 109, 114 117
           C 118 122, 128 128, 132 118
           C 135 112, 128 110, 125 113"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Base Pedestal Filigree Lines */}
      <path
        d="M 88 165
           C 93 162, 97 157, 100 151
           C 103 157, 107 162, 112 165"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 76 182
           C 88 178, 100 178, 100 178
           C 100 178, 112 178, 124 182"
        fill="none"
        stroke="url(#goldStroke)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Tiny Diamonds / Stars inside Spades */}
      <circle cx="100" cy="115" r="2.5" fill="url(#goldGradient)" />
      <circle cx="86" cy="98" r="1.8" fill="url(#goldGradient)" />
      <circle cx="114" cy="98" r="1.8" fill="url(#goldGradient)" />
      <circle cx="100" cy="46" r="2" fill="url(#goldGradient)" />
    </svg>
  );
};
