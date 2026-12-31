import React from "react";

interface FamousLastWordsArtProps {
  quoteId: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "full";
}

export default function FamousLastWordsArt({
  quoteId,
  className = "",
  size = "full"
}: FamousLastWordsArtProps) {
  const normalizedId = quoteId.toLowerCase();

  // 1. TRUST ME ("quote-trust-me")
  if (normalizedId.includes("trust-me")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-amber-950 via-slate-950 to-indigo-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="trustGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>
            <linearGradient id="trustGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="handGradLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <linearGradient id="handGradRight" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
            <filter id="trustGlowFilter">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background Grid & Particles */}
          <rect width="400" height="300" fill="#090d16" />
          <path d="M0 50 L400 50 M0 100 L400 100 M0 150 L400 150 M0 200 L400 200 M0 250 L400 250" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M50 0 L50 300 M100 0 L100 300 M150 0 L150 300 M200 0 L200 300 M250 0 L250 300 M300 0 L300 300 M350 0 L350 300" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

          {/* Glowing Aura Behind Handshake */}
          <circle cx="200" cy="140" r="85" fill="url(#trustGlow)" filter="url(#trustGlowFilter)" />
          <circle cx="200" cy="140" r="60" fill="#eab308" opacity="0.1" />

          {/* Supercar / Jet Silhouette in Background */}
          <path d="M120 90 L160 70 L240 70 L280 90 L320 95 L310 110 L90 110 L80 95 Z" fill="#1e1b4b" opacity="0.6" />
          <circle cx="130" cy="110" r="10" fill="#0284c7" opacity="0.5" />
          <circle cx="270" cy="110" r="10" fill="#0284c7" opacity="0.5" />

          {/* Disappearing Money & Coins falling into shredder */}
          <g filter="url(#trustGlowFilter)">
            <circle cx="90" cy="180" r="8" fill="#eab308" />
            <circle cx="110" cy="210" r="6" fill="#f59e0b" />
            <circle cx="290" cy="190" r="9" fill="#eab308" />
            <circle cx="310" cy="220" r="7" fill="#f59e0b" />
            <rect x="70" y="230" width="22" height="12" rx="2" fill="#22c55e" opacity="0.8" transform="rotate(25 70 230)" />
            <rect x="300" y="220" width="22" height="12" rx="2" fill="#22c55e" opacity="0.8" transform="rotate(-30 300 220)" />
          </g>

          {/* Realistic 3D Glowing Handshake */}
          {/* Left Arm & Sleeve */}
          <path d="M30 160 L120 150 L145 130 L135 170 L30 185 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <rect x="115" y="145" width="12" height="28" fill="#f8fafc" rx="2" transform="rotate(-10 115 145)" />

          {/* Right Arm & Sleeve */}
          <path d="M370 160 L280 150 L255 130 L265 170 L370 185 Z" fill="#311042" stroke="#ec4899" strokeWidth="2" />
          <rect x="270" y="145" width="12" height="28" fill="#f8fafc" rx="2" transform="rotate(10 270 145)" />

          {/* Interlocked Hands */}
          <g filter="url(#trustGlowFilter)">
            {/* Left Hand Palm & Fingers */}
            <path d="M125 145 C150 135, 175 130, 195 140 C205 145, 210 155, 195 165 C180 175, 150 170, 125 165 Z" fill="url(#handGradLeft)" />
            {/* Right Hand Fingers Wrapping Over */}
            <path d="M275 145 C250 135, 225 130, 205 140 C195 145, 190 155, 205 165 C220 175, 250 170, 275 165 Z" fill="url(#handGradRight)" />
            {/* Thumb Clasp Top */}
            <path d="M180 130 C190 120, 210 120, 220 132 C210 140, 190 140, 180 130 Z" fill="#fef08a" />
          </g>

          {/* Electric Spark at Clasp Center */}
          <polygon points="200,120 205,135 220,135 208,145 213,160 200,148 187,160 192,145 180,135 195,135" fill="#ffffff" filter="url(#trustGlowFilter)" />

          {/* Cracked Glass Overlay */}
          <path d="M180 40 L210 90 L240 80 M210 90 L190 140 M210 90 L250 110" stroke="#f8fafc" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />

          {/* Stamp Banner at Bottom */}
          <rect x="80" y="240" width="240" height="38" rx="8" fill="#020617" stroke="#eab308" strokeWidth="2" />
          <text x="200" y="264" fill="#fef08a" fontSize="16" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="2">
            🤝 "TRUST ME."
          </text>
        </svg>
      </div>
    );
  }

  // 2. IT CAN'T GO LOWER ("quote-cant-go-lower")
  if (normalizedId.includes("cant-go-lower") || normalizedId.includes("can-not-go-lower")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-red-950 via-slate-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="chartPlunge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="35%" stopColor="#eab308" />
              <stop offset="70%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
            <linearGradient id="magmaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="50%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <filter id="redFireGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Subterranean Background */}
          <rect width="400" height="300" fill="#080202" />

          {/* Iron Floor Cracking */}
          <rect x="30" y="160" width="340" height="12" fill="#334155" rx="2" />
          <path d="M120 160 L140 172 M130 160 L150 172 M200 160 L220 172 M280 160 L300 172" stroke="#020617" strokeWidth="2" />

          {/* Broken Floor Hole */}
          <polygon points="170,160 250,160 270,280 150,280" fill="#180404" />
          <polygon points="180,210 240,210 260,280 160,280" fill="url(#magmaGrad)" opacity="0.9" filter="url(#redFireGlow)" />

          {/* Magma Bubbles */}
          <circle cx="190" cy="250" r="8" fill="#fef08a" filter="url(#redFireGlow)" />
          <circle cx="230" cy="265" r="12" fill="#fdba74" filter="url(#redFireGlow)" />

          {/* Drilling Stock Line Crashing Down */}
          <path d="M40 50 L90 70 L130 60 L180 110 L210 160 L215 260" stroke="url(#chartPlunge)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" filter="url(#redFireGlow)" />

          {/* Drill Bit at the Tip */}
          <g transform="translate(215, 260)" filter="url(#redFireGlow)">
            <polygon points="0,0 -12,-20 12,-20" fill="#fef08a" />
            <polygon points="0,15 -8,0 8,0" fill="#f97316" />
          </g>

          {/* Candlesticks along the drop */}
          <line x1="90" y1="50" x2="90" y2="85" stroke="#22c55e" strokeWidth="2" />
          <rect x="85" y="60" width="10" height="15" fill="#22c55e" rx="1" />

          <line x1="130" y1="45" x2="130" y2="75" stroke="#22c55e" strokeWidth="2" />
          <rect x="125" y="50" width="10" height="15" fill="#22c55e" rx="1" />

          <line x1="180" y1="90" x2="180" y2="130" stroke="#ef4444" strokeWidth="2" />
          <rect x="175" y="100" width="10" height="22" fill="#ef4444" rx="1" />

          <line x1="210" y1="140" x2="210" y2="190" stroke="#ef4444" strokeWidth="2" />
          <rect x="205" y="150" width="10" height="30" fill="#ef4444" rx="1" />

          {/* Floating Gauges: -99.99% */}
          <rect x="240" y="60" width="120" height="36" rx="6" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
          <text x="300" y="84" fill="#fca5a5" fontSize="15" fontWeight="900" fontFamily="mono" textAnchor="middle">
            -99.99%
          </text>

          {/* Banner */}
          <rect x="70" y="240" width="260" height="38" rx="8" fill="#0f0202" stroke="#ef4444" strokeWidth="2" />
          <text x="200" y="264" fill="#fca5a5" fontSize="15" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            📉 "IT CAN'T GO LOWER."
          </text>
        </svg>
      </div>
    );
  }

  // 3. ONE MORE TRADE ("quote-one-more-trade")
  if (normalizedId.includes("one-more-trade")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-amber-950 via-slate-950 to-purple-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="goldSlot" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <filter id="slotGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Casino Background */}
          <rect width="400" height="300" fill="#0d0714" />
          <circle cx="200" cy="130" r="120" fill="#d97706" opacity="0.15" filter="url(#slotGlow)" />

          {/* Slot Machine Frame */}
          <rect x="80" y="40" width="240" height="180" rx="20" fill="#1e1b4b" stroke="url(#goldSlot)" strokeWidth="4" />
          <rect x="95" y="55" width="210" height="40" rx="8" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />

          {/* Clock at 3:59:59 PM */}
          <text x="200" y="81" fill="#ef4444" fontSize="20" fontWeight="900" fontFamily="mono" textAnchor="middle" filter="url(#slotGlow)">
            3:59:59 PM
          </text>

          {/* Slot Reels */}
          <g transform="translate(105, 105)">
            {/* Reel 1 */}
            <rect x="0" y="0" width="55" height="75" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <text x="27.5" y="48" fontSize="28" textAnchor="middle">🎰</text>

            {/* Reel 2 */}
            <rect x="67" y="0" width="55" height="75" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <text x="94.5" y="48" fontSize="28" textAnchor="middle">🔥</text>

            {/* Reel 3 */}
            <rect x="134" y="0" width="55" height="75" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <text x="161.5" y="48" fontSize="28" textAnchor="middle">0DTE</text>
          </g>

          {/* Slot Machine Lever on Right */}
          <path d="M320 120 L355 90" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
          <circle cx="360" cy="85" r="14" fill="#ef4444" filter="url(#slotGlow)" />

          {/* Strobe Light / Margin Call Alert Top */}
          <circle cx="200" cy="30" r="12" fill="#ef4444" filter="url(#slotGlow)" />
          <path d="M180 20 L220 20 L200 5 Z" fill="#fef08a" opacity="0.8" />

          {/* Banner */}
          <rect x="70" y="240" width="260" height="38" rx="8" fill="#110826" stroke="#f59e0b" strokeWidth="2" />
          <text x="200" y="264" fill="#fde047" fontSize="15" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🎰 "ONE MORE TRADE."
          </text>
        </svg>
      </div>
    );
  }

  // 4. I'M HOLDING ("quote-im-holding")
  if (normalizedId.includes("im-holding") || normalizedId.includes("i-am-holding")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-sky-950 via-slate-950 to-indigo-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="diamondGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <filter id="diamondGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background Vault Grid */}
          <rect width="400" height="300" fill="#030b14" />
          <circle cx="200" cy="130" r="90" fill="#0284c7" opacity="0.2" filter="url(#diamondGlow)" />

          {/* Heavy Stone Bag Being Held */}
          <path d="M130 90 Q200 60 270 90 L290 180 Q200 210 110 180 Z" fill="#334155" stroke="#64748b" strokeWidth="3" />
          <path d="M150 110 L250 110 L260 170 L140 170 Z" fill="#1e293b" opacity="0.6" />
          <text x="200" y="145" fill="#94a3b8" fontSize="16" fontWeight="900" fontFamily="mono" textAnchor="middle">
            HEAVY BAG
          </text>

          {/* Prismatic Diamond Hands Clamping Bag */}
          <g filter="url(#diamondGlow)">
            {/* Left Diamond Hand */}
            <path d="M60 170 L140 160 L160 140 L150 180 L80 195 Z" fill="url(#diamondGrad)" />
            <polygon points="140,160 160,140 150,180" fill="#7dd3fc" />
            <polygon points="60,170 140,160 80,195" fill="#0284c7" />

            {/* Right Diamond Hand */}
            <path d="M340 170 L260 160 L240 140 L250 180 L320 195 Z" fill="url(#diamondGrad)" />
            <polygon points="260,160 240,140 250,180" fill="#7dd3fc" />
            <polygon points="340,170 260,160 320,195" fill="#0284c7" />
          </g>

          {/* Floating Diamond Sparkles */}
          <polygon points="200,30 205,45 220,45 208,55 213,70 200,58 187,70 192,55 180,45 195,45" fill="#e0f2fe" filter="url(#diamondGlow)" />
          <polygon points="80,60 83,70 93,70 85,77 88,87 80,80 72,87 75,77 67,70 77,70" fill="#38bdf8" />
          <polygon points="320,60 323,70 333,70 325,77 328,87 320,80 312,87 315,77 307,70 317,70" fill="#38bdf8" />

          {/* Banner */}
          <rect x="70" y="240" width="260" height="38" rx="8" fill="#041326" stroke="#38bdf8" strokeWidth="2" />
          <text x="200" y="264" fill="#bae6fd" fontSize="15" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            💎 "I'M HOLDING."
          </text>
        </svg>
      </div>
    );
  }

  // 5. THIS IS THE BOTTOM ("quote-this-is-bottom")
  if (normalizedId.includes("this-is-bottom") || normalizedId.includes("this-is-the-bottom")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="emeraldGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Cavern Background */}
          <rect width="400" height="300" fill="#02120b" />

          {/* Subterranean Layers Lines */}
          <line x1="20" y1="90" x2="380" y2="90" stroke="#064e3b" strokeWidth="2" strokeDasharray="6 4" />
          <text x="30" y="82" fill="#059669" fontSize="10" fontFamily="mono" fontWeight="bold">LEVEL 1 FLOOR</text>

          <line x1="20" y1="150" x2="380" y2="150" stroke="#064e3b" strokeWidth="2" strokeDasharray="6 4" />
          <text x="30" y="142" fill="#059669" fontSize="10" fontFamily="mono" fontWeight="bold">BASEMENT 2</text>

          <line x1="20" y1="210" x2="380" y2="210" stroke="#10b981" strokeWidth="3" />
          <text x="30" y="202" fill="#34d399" fontSize="10" fontFamily="mono" fontWeight="black">SUB-BASEMENT 5 (CURRENT)</text>

          {/* Trampoline on Sub-Basement 5 */}
          <rect x="140" y="202" width="120" height="8" rx="3" fill="#10b981" filter="url(#emeraldGlow)" />
          <line x1="150" y1="210" x2="140" y2="225" stroke="#34d399" strokeWidth="3" />
          <line x1="250" y1="210" x2="260" y2="225" stroke="#34d399" strokeWidth="3" />

          {/* Bouncing Green Dead Cat */}
          <g transform="translate(180, 140)" filter="url(#emeraldGlow)">
            <ellipse cx="20" cy="30" rx="18" ry="12" fill="#34d399" />
            <circle cx="32" cy="22" r="10" fill="#34d399" />
            <polygon points="26,14 30,2 34,14" fill="#10b981" />
            <polygon points="34,14 38,4 42,14" fill="#10b981" />
            <path d="M0 30 Q-15 15 -10 0" stroke="#34d399" strokeWidth="3" fill="none" />
          </g>

          {/* Trajectory Arcs */}
          <path d="M120 180 Q160 110 200 170 Q240 120 280 190" stroke="#6ee7b7" strokeWidth="2" strokeDasharray="4 4" fill="none" />

          {/* Banner */}
          <rect x="60" y="240" width="280" height="38" rx="8" fill="#022013" stroke="#10b981" strokeWidth="2" />
          <text x="200" y="264" fill="#a7f3d0" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🕳️ "THIS IS THE BOTTOM."
          </text>
        </svg>
      </div>
    );
  }

  // 6. WHAT'S THE WORST THAT COULD HAPPEN ("quote-worst-that-could-happen")
  if (normalizedId.includes("worst-that-could-happen") || normalizedId.includes("worst")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-purple-950 via-slate-950 to-rose-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="purpleGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Dark Background */}
          <rect width="400" height="300" fill="#0f0716" />

          {/* Pandora's Chest Opening */}
          <rect x="130" y="120" width="140" height="80" rx="10" fill="#3b0764" stroke="#a855f7" strokeWidth="3" />
          <path d="M120 120 L200 60 L280 120 Z" fill="#581c87" stroke="#c084fc" strokeWidth="2" />

          {/* Beams of Chaotic Warning Light Emerging */}
          <polygon points="200,80 80,10 120,10" fill="#f43f5e" opacity="0.6" filter="url(#purpleGlow)" />
          <polygon points="200,80 280,10 320,10" fill="#a855f7" opacity="0.6" filter="url(#purpleGlow)" />
          <polygon points="200,80 180,5 220,5" fill="#f59e0b" opacity="0.7" filter="url(#purpleGlow)" />

          {/* Floating Warning Icons */}
          <g filter="url(#purpleGlow)">
            <text x="90" y="50" fontSize="24">⚠️</text>
            <text x="290" y="50" fontSize="24">🚨</text>
            <text x="190" y="35" fontSize="26">⚡</text>
          </g>

          {/* Banner */}
          <rect x="40" y="240" width="320" height="38" rx="8" fill="#1b092b" stroke="#c084fc" strokeWidth="2" />
          <text x="200" y="264" fill="#e9d5ff" fontSize="13" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">
            🤷 "WHAT'S THE WORST THAT COULD HAPPEN?"
          </text>
        </svg>
      </div>
    );
  }

  // 7. I'LL SELL TOMORROW ("quote-ill-sell-tomorrow")
  if (normalizedId.includes("ill-sell-tomorrow") || normalizedId.includes("sell-tomorrow")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-yellow-950 via-slate-950 to-amber-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="yellowGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Dark Room Background */}
          <rect width="400" height="300" fill="#0f0c03" />

          {/* Alarm Clock */}
          <circle cx="130" cy="130" r="50" fill="#1e1b4b" stroke="#eab308" strokeWidth="4" filter="url(#yellowGlow)" />
          {/* Bell ears */}
          <circle cx="90" cy="90" r="16" fill="#eab308" />
          <circle cx="170" cy="90" r="16" fill="#eab308" />
          {/* Clock face */}
          <circle cx="130" cy="130" r="40" fill="#f8fafc" />
          {/* Hands set to 9:30 */}
          <line x1="130" y1="130" x2="110" y2="130" stroke="#020617" strokeWidth="4" strokeLinecap="round" />
          <line x1="130" y1="130" x2="130" y2="100" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

          {/* Gap Down Cliff Chart on Right */}
          <path d="M220 70 L280 70 L280 180 L350 180" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" fill="none" filter="url(#yellowGlow)" />
          <line x1="280" y1="70" x2="280" y2="180" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 4" />

          <text x="315" y="150" fill="#fca5a5" fontSize="12" fontWeight="900" fontFamily="mono">
            GAP DOWN -80%
          </text>

          {/* Banner */}
          <rect x="60" y="240" width="280" height="38" rx="8" fill="#211a04" stroke="#eab308" strokeWidth="2" />
          <text x="200" y="264" fill="#fef08a" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            📅 "I'LL SELL TOMORROW."
          </text>
        </svg>
      </div>
    );
  }

  // 8. BRO IT'S GUARANTEED ("quote-bro-its-guaranteed")
  if (normalizedId.includes("bro-its-guaranteed") || normalizedId.includes("guaranteed")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-cyan-950 via-slate-950 to-blue-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="cyanGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Gym & Cyber Grid Background */}
          <rect width="400" height="300" fill="#040e17" />

          {/* Dumbbell Icon Left */}
          <rect x="70" y="110" width="16" height="50" rx="4" fill="#0891b2" />
          <rect x="130" y="110" width="16" height="50" rx="4" fill="#0891b2" />
          <rect x="86" y="130" width="44" height="10" fill="#0284c7" />

          {/* Backward Cyan Cap Right */}
          <path d="M240 140 C240 100 290 100 320 140 Z" fill="#06b6d4" filter="url(#cyanGlow)" />
          <rect x="230" y="135" width="45" height="10" rx="3" fill="#0284c7" />

          {/* Holographic Guarantee Certificate */}
          <rect x="120" y="60" width="160" height="110" rx="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" filter="url(#cyanGlow)" />
          <text x="200" y="90" fill="#67e8f9" fontSize="12" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
            GUARANTEED 100%
          </text>
          <text x="200" y="110" fill="#ef4444" fontSize="14" fontWeight="900" fontFamily="mono" textAnchor="middle">
            CAPITAL LOSS
          </text>
          <circle cx="200" cy="140" r="16" fill="#06b6d4" opacity="0.8" />
          <text x="200" y="145" fill="#ffffff" fontSize="10" fontWeight="900" textAnchor="middle">SEAL</text>

          {/* Banner */}
          <rect x="60" y="240" width="280" height="38" rx="8" fill="#061a29" stroke="#22d3ee" strokeWidth="2" />
          <text x="200" y="264" fill="#a5f3fc" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🧢 "BRO, IT'S GUARANTEED."
          </text>
        </svg>
      </div>
    );
  }

  // 9. WE'RE SO BACK ("quote-were-so-back")
  if (normalizedId.includes("were-so-back") || normalizedId.includes("so-back")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="rocketGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Deep Space Background */}
          <rect width="400" height="300" fill="#02140d" />

          {/* Fireworks Sparks */}
          <circle cx="80" cy="60" r="3" fill="#fde047" filter="url(#rocketGlow)" />
          <circle cx="320" cy="70" r="3" fill="#4ade80" filter="url(#rocketGlow)" />
          <circle cx="100" cy="100" r="2" fill="#38bdf8" />
          <circle cx="300" cy="110" r="2" fill="#f43f5e" />

          {/* Crater in background */}
          <path d="M50 200 Q200 240 350 200" stroke="#065f46" strokeWidth="3" fill="none" />

          {/* Tiny +0.4% Candle on Crater */}
          <line x1="200" y1="180" x2="200" y2="210" stroke="#22c55e" strokeWidth="2" />
          <rect x="195" y="190" width="10" height="12" fill="#22c55e" rx="1" />

          {/* Roaring Emerald Rocket Ship */}
          <g transform="translate(180, 50)" filter="url(#rocketGlow)">
            {/* Rocket Tail Flames */}
            <polygon points="10,80 20,120 30,80" fill="#f97316" />
            <polygon points="14,80 20,105 26,80" fill="#fde047" />

            {/* Rocket Body */}
            <path d="M20 10 C35 30 35 70 35 80 L5 80 C5 70 5 30 20 10 Z" fill="#f8fafc" stroke="#10b981" strokeWidth="2" />
            {/* Fins */}
            <polygon points="5,60 -8,85 5,80" fill="#059669" />
            <polygon points="35,60 48,85 35,80" fill="#059669" />
            {/* Laser Eyes Porthole */}
            <circle cx="20" cy="45" r="8" fill="#020617" />
            <circle cx="20" cy="45" r="4" fill="#22c55e" />
          </g>

          {/* Banner */}
          <rect x="60" y="240" width="280" height="38" rx="8" fill="#022416" stroke="#10b981" strokeWidth="2" />
          <text x="200" y="264" fill="#a7f3d0" fontSize="15" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🚀 "WE'RE SO BACK."
          </text>
        </svg>
      </div>
    );
  }

  // 10. IT'S BASICALLY FREE MONEY ("quote-basically-free-money")
  if (normalizedId.includes("free-money") || normalizedId.includes("basically-free")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-amber-950 via-yellow-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="freeGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background */}
          <rect width="400" height="300" fill="#140f02" />

          {/* Flying Dollar Bills */}
          <g opacity="0.6">
            <rect x="50" y="60" width="35" height="20" rx="3" fill="#22c55e" transform="rotate(-15 50 60)" />
            <rect x="310" y="80" width="35" height="20" rx="3" fill="#22c55e" transform="rotate(20 310 80)" />
            <rect x="80" y="180" width="35" height="20" rx="3" fill="#22c55e" transform="rotate(10 80 180)" />
          </g>

          {/* Golden Mousetrap Frame */}
          <rect x="110" y="120" width="180" height="80" rx="8" fill="#78350f" stroke="#f59e0b" strokeWidth="3" />
          <rect x="130" y="110" width="10" height="90" fill="#d97706" />
          {/* Spring Snap Mechanism */}
          <circle cx="200" cy="160" r="14" fill="#eab308" filter="url(#freeGlow)" />

          {/* 2000% APY Cheese Bait */}
          <polygon points="185,125 215,125 200,95" fill="#fef08a" filter="url(#freeGlow)" />
          <circle cx="195" cy="115" r="2" fill="#d97706" />
          <text x="200" y="85" fill="#fef08a" fontSize="12" fontWeight="900" fontFamily="mono" textAnchor="middle">
            2,000% APY
          </text>

          {/* Banner */}
          <rect x="50" y="240" width="300" height="38" rx="8" fill="#241a02" stroke="#f59e0b" strokeWidth="2" />
          <text x="200" y="264" fill="#fef08a" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            💸 "IT'S BASICALLY FREE MONEY."
          </text>
        </svg>
      </div>
    );
  }

  // 11. I DID MY RESEARCH ("quote-i-did-my-research")
  if (normalizedId.includes("i-did-my-research") || normalizedId.includes("research")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-violet-950 via-indigo-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="researchGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Lab Background */}
          <rect width="400" height="300" fill="#0b0716" />

          {/* Microscope Left */}
          <path d="M80 180 L140 180 M110 180 L110 90 L150 70 M150 70 L170 90" stroke="#818cf8" strokeWidth="6" strokeLinecap="round" fill="none" filter="url(#researchGlow)" />
          <circle cx="110" cy="180" r="15" fill="#312e81" />

          {/* Crayon Napkin Trendline Right */}
          <rect x="210" y="60" width="140" height="120" rx="6" fill="#f8fafc" stroke="#c7d2fe" strokeWidth="2" />
          {/* Crayon Trendline drawn backwards */}
          <path d="M225 150 L260 120 L290 160 L330 80" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="280" y="170" fill="#6366f1" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
            TIKTOK PHONK ANALYSIS
          </text>

          {/* Banner */}
          <rect x="60" y="240" width="280" height="38" rx="8" fill="#130b2b" stroke="#818cf8" strokeWidth="2" />
          <text x="200" y="264" fill="#c7d2fe" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🔬 "I DID MY RESEARCH."
          </text>
        </svg>
      </div>
    );
  }

  // 12. DON'T PANIC ("quote-dont-panic")
  if (normalizedId.includes("dont-panic") || normalizedId.includes("don-not-panic")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-yellow-950 via-orange-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="fireGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Dark Room */}
          <rect width="400" height="300" fill="#170902" />

          {/* Office Chair on Fire */}
          <rect x="175" y="130" width="50" height="60" rx="6" fill="#451a03" stroke="#f97316" strokeWidth="2" />
          <rect x="170" y="190" width="60" height="12" rx="3" fill="#1c1917" />
          <line x1="200" y1="202" x2="200" y2="225" stroke="#44403c" strokeWidth="6" />

          {/* Roaring Orange & Yellow Flames */}
          <g filter="url(#fireGlow)">
            <path d="M165 140 Q150 90 180 70 Q170 110 200 80 Q220 110 210 70 Q240 100 235 140 Z" fill="#ef4444" />
            <path d="M175 140 Q165 100 185 85 Q180 115 200 95 Q215 115 205 85 Q225 110 225 140 Z" fill="#f97316" />
            <path d="M185 140 Q180 110 195 100 Q192 120 200 110 Q210 120 205 100 Q215 115 215 140 Z" fill="#fef08a" />
          </g>

          {/* Large Friendly Letters "DON'T PANIC" */}
          <text x="200" y="50" fill="#fde047" fontSize="26" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" filter="url(#fireGlow)" letterSpacing="2">
            DON'T PANIC
          </text>

          {/* Calm Cup of Tea on Desk Right */}
          <rect x="280" y="180" width="30" height="25" rx="4" fill="#f8fafc" />
          <path d="M310 185 Q320 192 310 200" stroke="#f8fafc" strokeWidth="3" fill="none" />
          <path d="M290 175 Q295 165 290 155" stroke="#d1d5db" strokeWidth="2" fill="none" opacity="0.7" />

          {/* Banner */}
          <rect x="70" y="240" width="260" height="38" rx="8" fill="#2b1003" stroke="#f97316" strokeWidth="2" />
          <text x="200" y="264" fill="#fed7aa" fontSize="15" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🧘 "DON'T PANIC."
          </text>
        </svg>
      </div>
    );
  }

  // 13. THIS TIME IS DIFFERENT ("quote-this-time-is-different")
  if (normalizedId.includes("this-time-is-different") || normalizedId.includes("different")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-purple-950 via-slate-950 to-indigo-950 flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="crystalGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Night Sky Background */}
          <rect width="400" height="300" fill="#0b0518" />

          {/* Golden Celestial Rings */}
          <circle cx="200" cy="120" r="80" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          <circle cx="200" cy="120" r="95" stroke="#c084fc" strokeWidth="1" opacity="0.5" fill="none" />

          {/* Crystal Ball Stand */}
          <path d="M170 190 L230 190 L220 220 L180 220 Z" fill="#4c1d95" stroke="#a855f7" strokeWidth="2" />

          {/* Crystal Ball Orb */}
          <circle cx="200" cy="120" r="60" fill="#581c87" opacity="0.8" filter="url(#crystalGlow)" stroke="#e9d5ff" strokeWidth="2" />

          {/* 1637 Dutch Tulip Bulb inside Orb */}
          <g transform="translate(185, 95)">
            {/* Stem */}
            <path d="M15 50 Q12 35 15 25" stroke="#22c55e" strokeWidth="4" fill="none" />
            {/* Tulip Petals */}
            <path d="M5 25 C5 5, 25 5, 25 25 Z" fill="#f43f5e" />
            <path d="M10 25 C10 10, 30 10, 30 25 Z" fill="#fb7185" />
            <path d="M0 25 C0 10, 15 10, 15 25 Z" fill="#e11d48" />
          </g>

          {/* Banner */}
          <rect x="50" y="240" width="300" height="38" rx="8" fill="#1b0836" stroke="#c084fc" strokeWidth="2" />
          <text x="200" y="264" fill="#f3e8ff" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🔮 "THIS TIME IS DIFFERENT."
          </text>
        </svg>
      </div>
    );
  }

  // 14. MY FRIEND KNOWS A GUY ("quote-friend-knows-a-guy")
  if (normalizedId.includes("friend-knows-a-guy") || normalizedId.includes("knows-a-guy")) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-zinc-950 via-slate-950 to-black flex items-center justify-center select-none ${className}`}>
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
          <defs>
            <filter id="noirGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Noir City Background */}
          <rect width="400" height="300" fill="#09090b" />

          {/* Vintage Streetlamp Light Cone */}
          <polygon points="100,0 60,300 240,300" fill="#fef08a" opacity="0.12" />

          {/* Trench Coat Silhouette */}
          <path d="M120 120 L180 120 L210 230 L90 230 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
          {/* Fedora Hat */}
          <path d="M110 110 L190 110 M125 110 Q150 80 175 110 Z" stroke="#71717a" strokeWidth="3" fill="#27272a" />

          {/* Confidential Folder Right */}
          <rect x="230" y="110" width="120" height="90" rx="6" fill="#a16207" stroke="#f59e0b" strokeWidth="2" filter="url(#noirGlow)" />
          <text x="290" y="145" fill="#fef08a" fontSize="11" fontWeight="900" fontFamily="mono" textAnchor="middle">
            INSIDER TIP
          </text>
          <rect x="250" y="160" width="80" height="22" fill="#ef4444" rx="3" />
          <text x="290" y="175" fill="#ffffff" fontSize="9" fontWeight="900" fontFamily="mono" textAnchor="middle">
            PRICED IN 2018
          </text>

          {/* Banner */}
          <rect x="50" y="240" width="300" height="38" rx="8" fill="#18181b" stroke="#71717a" strokeWidth="2" />
          <text x="200" y="264" fill="#e4e4e7" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
            🕵️ "MY FRIEND KNOWS A GUY."
          </text>
        </svg>
      </div>
    );
  }

  // 15. HOW BAD COULD IT BE / DEFAULT ("quote-how-bad-could-it-be")
  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-rose-950 via-slate-950 to-black flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
        <defs>
          <linearGradient id="skullGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <filter id="mythicGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Cosmic Vortex */}
        <rect width="400" height="300" fill="#0f0307" />
        <circle cx="200" cy="130" r="100" fill="#9f1239" opacity="0.2" filter="url(#mythicGlow)" />

        {/* Mythic Golden Skull */}
        <g transform="translate(150, 60)" filter="url(#mythicGlow)">
          <path d="M50 10 C15 10 10 50 10 70 C10 90 25 100 30 110 L70 110 C75 100 90 90 90 70 C90 50 85 10 50 10 Z" fill="url(#skullGold)" stroke="#fef08a" strokeWidth="2" />
          {/* Eye Sockets (Golden Coins) */}
          <circle cx="33" cy="60" r="14" fill="#020617" />
          <circle cx="67" cy="60" r="14" fill="#020617" />
          <circle cx="33" cy="60" r="8" fill="#eab308" />
          <circle cx="67" cy="60" r="8" fill="#eab308" />
          {/* Nose hole */}
          <polygon points="50,75 44,88 56,88" fill="#020617" />
          {/* Teeth */}
          <rect x="35" y="100" width="6" height="10" fill="#020617" rx="1" />
          <rect x="43" y="100" width="6" height="10" fill="#020617" rx="1" />
          <rect x="51" y="100" width="6" height="10" fill="#020617" rx="1" />
          <rect x="59" y="100" width="6" height="10" fill="#020617" rx="1" />
        </g>

        {/* Banner */}
        <rect x="50" y="240" width="300" height="38" rx="8" fill="#2a0612" stroke="#f43f5e" strokeWidth="2" />
        <text x="200" y="264" fill="#fecdd3" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">
          💀 "HOW BAD COULD IT BE?"
        </text>
      </svg>
    </div>
  );
}
