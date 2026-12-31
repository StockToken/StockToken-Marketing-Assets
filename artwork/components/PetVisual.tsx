import React from "react";
import { CollectiblePet, getPetById } from "../data/pets";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface PetVisualProps {
  pet?: CollectiblePet | string;
  petId?: string;
  className?: string;
  variant?: "card" | "thumbnail" | "shoulder" | "mini" | "roam";
  showDetails?: boolean;
  interactive?: boolean;
  isLight?: boolean;
  isEquipped?: boolean;
  animated?: boolean;
  compact?: boolean;
}

export default function PetVisual({
  pet,
  petId,
  className = "w-full h-full",
  variant = "card",
  showDetails = false,
  animated = true,
  compact = false,
}: PetVisualProps) {
  const petData: CollectiblePet | undefined = typeof pet === "string" 
    ? getPetById(pet) 
    : pet || (petId ? getPetById(petId) : undefined);

  if (!petData) {
    return (
      <div className={`flex items-center justify-center bg-slate-900/60 rounded-xl border border-slate-800 text-slate-500 ${className}`}>
        <Sparkles className="w-6 h-6 animate-pulse text-slate-600" />
      </div>
    );
  }

  const {
    id,
    name,
    animal,
    bgGradient,
    borderGlow,
    description,
    imagePrompt,
    perks,
    quote
  } = petData;

  // Custom high-fidelity vector character art matching all 20 uploaded pet references
  const renderPetArtwork = () => {
    switch (id) {
      // 1. Royal Rat (Cute happy smiling grey rat with pink ears, paws on tummy, pink tail)
      case "pet-royal-rat":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Rat Tail */}
            <path d="M70 170 C40 180 15 150 20 120 C22 105 32 110 30 125 C25 145 45 165 75 155 Z" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" />
            {/* Rat Body */}
            <ellipse cx="105" cy="130" rx="46" ry="42" fill="#94a3b8" stroke="#64748b" strokeWidth="2.5" />
            {/* White Tummy */}
            <ellipse cx="105" cy="135" rx="30" ry="28" fill="#f8fafc" />
            {/* Feet */}
            <ellipse cx="78" cy="172" rx="14" ry="7" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" />
            <ellipse cx="132" cy="172" rx="14" ry="7" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" />
            {/* Big Rounded Ears */}
            <circle cx="58" cy="72" r="26" fill="#94a3b8" stroke="#64748b" strokeWidth="2.5" />
            <circle cx="58" cy="72" r="18" fill="#fda4af" />
            <circle cx="152" cy="72" r="26" fill="#94a3b8" stroke="#64748b" strokeWidth="2.5" />
            <circle cx="152" cy="72" r="18" fill="#fda4af" />
            {/* Head */}
            <ellipse cx="105" cy="95" rx="38" ry="32" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.5" />
            {/* Cheeks */}
            <circle cx="76" cy="104" r="10" fill="#fecdd3" opacity="0.8" />
            <circle cx="134" cy="104" r="10" fill="#fecdd3" opacity="0.8" />
            {/* Big Glossy Eyes */}
            <ellipse cx="86" cy="85" rx="7" ry="9" fill="#0f172a" />
            <ellipse cx="124" cy="85" rx="7" ry="9" fill="#0f172a" />
            <circle cx="84" cy="82" r="3" fill="#ffffff" />
            <circle cx="122" cy="82" r="3" fill="#ffffff" />
            <circle cx="88" cy="88" r="1.5" fill="#ffffff" />
            <circle cx="126" cy="88" r="1.5" fill="#ffffff" />
            {/* Pink Button Nose */}
            <ellipse cx="105" cy="98" rx="6" ry="4" fill="#fb7185" />
            {/* Joyful Open Smile */}
            <path d="M96 106 Q105 120 114 106 Z" fill="#991b1b" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M99 110 Q105 116 111 110" fill="#fda4af" />
            {/* Cute Whiskers */}
            <line x1="75" y1="98" x2="35" y2="92" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="75" y1="104" x2="32" y2="108" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="135" y1="98" x2="175" y2="92" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="135" y1="104" x2="178" y2="108" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
            {/* Little Hands Clapped on Chest */}
            <ellipse cx="88" cy="126" rx="7" ry="6" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" />
            <ellipse cx="122" cy="126" rx="7" ry="6" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" />
          </svg>
        );

      // 2. Moonfang (3D crazy grinning black wolf with glowing orange eyes and tongue out)
      case "pet-moonfang":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Dark background glow */}
            <circle cx="100" cy="100" r="85" fill="#0f172a" />
            {/* Fiery ember particles */}
            <circle cx="35" cy="50" r="2" fill="#f97316" />
            <circle cx="170" cy="65" r="2.5" fill="#f97316" />
            <circle cx="165" cy="140" r="1.5" fill="#ea580c" />
            <circle cx="28" cy="130" r="2" fill="#ea580c" />
            {/* Wolf Neck and Shaggy Fur */}
            <path d="M50 190 L75 120 L40 100 L70 90 L55 50 L90 70 L100 40 L110 70 L145 50 L130 90 L160 100 L125 120 L150 190 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            {/* Orange Backlit Ears */}
            <polygon points="60,60 45,25 78,45" fill="#c2410c" />
            <polygon points="140,60 155,25 122,45" fill="#c2410c" />
            {/* Wolf Head Main */}
            <path d="M65 95 Q100 70 135 95 Q145 135 100 160 Q55 135 65 95 Z" fill="#334155" />
            {/* Huge Round Crazy Orange Eyes */}
            <circle cx="78" cy="85" r="15" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="122" cy="85" r="15" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <circle cx="78" cy="85" r="8" fill="#ea580c" />
            <circle cx="122" cy="85" r="8" fill="#ea580c" />
            <circle cx="78" cy="85" r="4.5" fill="#0f172a" />
            <circle cx="122" cy="85" r="4.5" fill="#0f172a" />
            <circle cx="76" cy="82" r="2" fill="#ffffff" />
            <circle cx="120" cy="82" r="2" fill="#ffffff" />
            {/* Big Black Snout */}
            <ellipse cx="100" cy="108" rx="20" ry="14" fill="#0f172a" />
            <ellipse cx="94" cy="108" rx="4" ry="3" fill="#334155" />
            <ellipse cx="106" cy="108" rx="4" ry="3" fill="#334155" />
            {/* Wide Grinning Open Mouth */}
            <path d="M72 118 Q100 115 128 118 Q125 175 100 175 Q75 175 72 118 Z" fill="#090d16" />
            {/* Sharp White Upper Teeth */}
            <path d="M78 120 L84 128 L90 120 L96 128 L100 120 L104 128 L110 120 L116 128 L122 120" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            {/* Wet Long Pink Tongue with Droplets */}
            <path d="M90 135 C90 135 84 185 100 190 C116 185 110 135 110 135 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
            <line x1="100" y1="140" x2="100" y2="180" stroke="#b91c1c" strokeWidth="1.5" />
            <circle cx="96" cy="155" r="1.5" fill="#fecaca" />
            <circle cx="104" cy="168" r="1" fill="#fecaca" />
          </svg>
        );

      // 3. Bog King (Vibrant sitting green cartoon frog with suction toes & big eyes)
      case "pet-bog-king":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Frog Body / Back Legs */}
            <ellipse cx="50" cy="140" rx="26" ry="18" fill="#15803d" transform="rotate(-20 50 140)" />
            <ellipse cx="150" cy="140" rx="26" ry="18" fill="#15803d" transform="rotate(20 150 140)" />
            {/* Webbed Back Feet with Round Suction Pads */}
            <path d="M35 160 Q25 175 30 180 M45 162 Q45 180 50 180 M55 160 Q65 178 70 176" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
            <path d="M165 160 Q175 175 170 180 M155 162 Q155 180 150 180 M145 160 Q135 178 130 176" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
            {/* Frog Main Belly Body */}
            <ellipse cx="100" cy="130" rx="46" ry="38" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
            <ellipse cx="100" cy="136" rx="32" ry="26" fill="#bbf7d0" />
            {/* Front Arms & Hands */}
            <path d="M72 135 L62 170" stroke="#22c55e" strokeWidth="10" strokeLinecap="round" />
            <circle cx="55" cy="174" r="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="63" cy="176" r="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="71" cy="174" r="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
            <path d="M128 135 L138 170" stroke="#22c55e" strokeWidth="10" strokeLinecap="round" />
            <circle cx="129" cy="174" r="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="137" cy="176" r="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="145" cy="174" r="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
            {/* Frog Head */}
            <ellipse cx="100" cy="90" rx="48" ry="34" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
            {/* Big Round Bulbous Eyes */}
            <circle cx="70" cy="62" r="22" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
            <circle cx="70" cy="62" r="16" fill="#f8fafc" />
            <circle cx="70" cy="62" r="12" fill="#0f172a" />
            <circle cx="66" cy="58" r="4" fill="#ffffff" />
            <circle cx="73" cy="66" r="1.5" fill="#ffffff" />
            <circle cx="130" cy="62" r="22" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
            <circle cx="130" cy="62" r="16" fill="#f8fafc" />
            <circle cx="130" cy="62" r="12" fill="#0f172a" />
            <circle cx="126" cy="58" r="4" fill="#ffffff" />
            <circle cx="133" cy="66" r="1.5" fill="#ffffff" />
            {/* Nostrils */}
            <ellipse cx="94" cy="82" rx="2" ry="3" fill="#15803d" />
            <ellipse cx="106" cy="82" rx="2" ry="3" fill="#15803d" />
            {/* Wide Cheerful Orange-Red Smile */}
            <path d="M60 88 Q100 112 140 88" fill="none" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );

      // 4. Black Duke (Playful black panther cub resting on jungle tree branch)
      case "pet-black-duke":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Jungle Tree Branch */}
            <path d="M10 160 Q100 175 190 145 L190 195 L10 195 Z" fill="#78350f" stroke="#451a03" strokeWidth="3" />
            {/* Panther Body & Rosettes */}
            <ellipse cx="100" cy="130" rx="55" ry="38" fill="#18181b" />
            {/* Paws Resting Over Branch */}
            <ellipse cx="70" cy="155" rx="14" ry="12" fill="#27272a" stroke="#09090b" strokeWidth="2" />
            <ellipse cx="130" cy="155" rx="14" ry="12" fill="#27272a" stroke="#09090b" strokeWidth="2" />
            {/* Panther Ears with White Inner Rim */}
            <circle cx="60" cy="65" r="18" fill="#18181b" />
            <circle cx="60" cy="65" r="10" fill="#f8fafc" />
            <circle cx="140" cy="65" r="18" fill="#18181b" />
            <circle cx="140" cy="65" r="10" fill="#f8fafc" />
            {/* Panther Cub Head */}
            <ellipse cx="100" cy="92" rx="42" ry="36" fill="#18181b" stroke="#09090b" strokeWidth="2" />
            {/* Golden Amber Eyes */}
            <ellipse cx="80" cy="85" rx="11" ry="13" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
            <ellipse cx="80" cy="85" rx="6" ry="10" fill="#0f172a" />
            <circle cx="77" cy="80" r="3" fill="#ffffff" />
            <ellipse cx="120" cy="85" rx="11" ry="13" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
            <ellipse cx="120" cy="85" rx="6" ry="10" fill="#0f172a" />
            <circle cx="117" cy="80" r="3" fill="#ffffff" />
            {/* White Muzzle and Chin */}
            <path d="M85 105 Q100 95 115 105 Q120 125 100 128 Q80 125 85 105 Z" fill="#f8fafc" />
            {/* Black Nose */}
            <polygon points="94,102 106,102 100,110" fill="#09090b" />
            {/* Happy Open Smile with Fangs */}
            <path d="M92 112 Q100 124 108 112" fill="#e11d48" stroke="#09090b" strokeWidth="1.5" />
            <polygon points="94,112 96,116 98,112" fill="#ffffff" />
            <polygon points="102,112 104,116 106,112" fill="#ffffff" />
            {/* White Whiskers */}
            <line x1="78" y1="108" x2="48" y2="105" stroke="#f8fafc" strokeWidth="1.5" />
            <line x1="78" y1="114" x2="52" y2="118" stroke="#f8fafc" strokeWidth="1.5" />
            <line x1="122" y1="108" x2="152" y2="105" stroke="#f8fafc" strokeWidth="1.5" />
            <line x1="122" y1="114" x2="148" y2="118" stroke="#f8fafc" strokeWidth="1.5" />
          </svg>
        );

      // 5. Velvet Beast (Cute fluffy brown teddy bear cub standing upright)
      case "pet-velvet-beast":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Bear Body */}
            <ellipse cx="100" cy="138" rx="42" ry="46" fill="#a16207" stroke="#78350f" strokeWidth="2.5" />
            {/* Cream Fluffy Belly */}
            <ellipse cx="100" cy="142" rx="26" ry="28" fill="#fef3c7" />
            {/* Bear Feet */}
            <ellipse cx="76" cy="180" rx="14" ry="8" fill="#78350f" />
            <ellipse cx="124" cy="180" rx="14" ry="8" fill="#78350f" />
            {/* Bear Arms */}
            <ellipse cx="62" cy="138" rx="12" ry="20" fill="#a16207" stroke="#78350f" strokeWidth="2" transform="rotate(15 62 138)" />
            <ellipse cx="138" cy="138" rx="12" ry="20" fill="#a16207" stroke="#78350f" strokeWidth="2" transform="rotate(-15 138 138)" />
            {/* Bear Ears */}
            <circle cx="62" cy="58" r="18" fill="#a16207" stroke="#78350f" strokeWidth="2.5" />
            <circle cx="62" cy="58" r="10" fill="#fde68a" />
            <circle cx="138" cy="58" r="18" fill="#a16207" stroke="#78350f" strokeWidth="2.5" />
            <circle cx="138" cy="58" r="10" fill="#fde68a" />
            {/* Head */}
            <circle cx="100" cy="85" r="38" fill="#b45309" stroke="#78350f" strokeWidth="2.5" />
            {/* Cream Muzzle */}
            <ellipse cx="100" cy="96" rx="20" ry="16" fill="#fef3c7" />
            {/* Large Brown Glossy Eyes */}
            <circle cx="82" cy="78" r="9" fill="#451a03" />
            <circle cx="80" cy="75" r="3.5" fill="#ffffff" />
            <circle cx="118" cy="78" r="9" fill="#451a03" />
            <circle cx="116" cy="75" r="3.5" fill="#ffffff" />
            {/* Black Button Nose & Smile */}
            <ellipse cx="100" cy="90" rx="7" ry="5" fill="#0f172a" />
            <path d="M94 98 Q100 106 106 98" fill="none" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
            {/* Rosy Cheeks */}
            <circle cx="72" cy="92" r="6" fill="#fda4af" opacity="0.6" />
            <circle cx="128" cy="92" r="6" fill="#fda4af" opacity="0.6" />
          </svg>
        );

      // 6. Dust Lord (Bright green cartoon gecko/lizard with big eyes)
      case "pet-dust-lord":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Lizard Body and Spikes */}
            <path d="M85 140 Q100 160 115 140 L120 180 L80 180 Z" fill="#84cc16" stroke="#4d7c0f" strokeWidth="2" />
            <path d="M120 150 Q160 155 170 140 Q160 165 110 170 Z" fill="#65a30d" />
            {/* Splayed Lizard Feet */}
            <ellipse cx="65" cy="175" rx="14" ry="6" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1.5" />
            <ellipse cx="135" cy="175" rx="14" ry="6" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1.5" />
            {/* Slender Green Neck */}
            <path d="M88 120 L88 85 L112 85 L112 120 Z" fill="#a3e635" />
            {/* Wide Cute Lizard Head */}
            <path d="M55 75 Q100 35 145 75 Q145 105 100 110 Q55 105 55 75 Z" fill="#84cc16" stroke="#4d7c0f" strokeWidth="2.5" />
            {/* Big Glossy Eyes on Sides */}
            <circle cx="75" cy="65" r="16" fill="#15803d" />
            <circle cx="75" cy="65" r="12" fill="#451a03" />
            <circle cx="72" cy="60" r="4.5" fill="#ffffff" />
            <circle cx="125" cy="65" r="16" fill="#15803d" />
            <circle cx="125" cy="65" r="12" fill="#451a03" />
            <circle cx="122" cy="60" r="4.5" fill="#ffffff" />
            {/* Cute Smirk Mouth */}
            <path d="M68 88 Q100 102 132 88" fill="none" stroke="#365314" strokeWidth="3" strokeLinecap="round" />
            {/* Nostrils */}
            <circle cx="94" cy="78" r="2" fill="#365314" />
            <circle cx="106" cy="78" r="2" fill="#365314" />
          </svg>
        );

      // 7. Swamp Prince (Friendly cartoon green crocodile standing upright near pond)
      case "pet-swamp-prince":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Crocodile Tail with Scutes */}
            <path d="M120 140 Q170 145 180 130 Q160 160 110 165 Z" fill="#15803d" stroke="#166534" strokeWidth="2" />
            {/* Body */}
            <ellipse cx="100" cy="130" rx="36" ry="42" fill="#22c55e" stroke="#166534" strokeWidth="2.5" />
            {/* Segmented Pale Yellow Belly */}
            <ellipse cx="100" cy="134" rx="22" ry="30" fill="#fef08a" />
            <line x1="82" y1="120" x2="118" y2="120" stroke="#ca8a04" strokeWidth="1.5" />
            <line x1="80" y1="135" x2="120" y2="135" stroke="#ca8a04" strokeWidth="1.5" />
            <line x1="84" y1="150" x2="116" y2="150" stroke="#ca8a04" strokeWidth="1.5" />
            {/* Standing Feet */}
            <ellipse cx="80" cy="176" rx="14" ry="7" fill="#15803d" stroke="#166534" strokeWidth="1.5" />
            <ellipse cx="120" cy="176" rx="14" ry="7" fill="#15803d" stroke="#166534" strokeWidth="1.5" />
            {/* Crocodile Head & Long Snout */}
            <path d="M60 85 Q40 90 45 102 Q75 110 120 95 Q140 70 100 65 Z" fill="#22c55e" stroke="#166534" strokeWidth="2.5" />
            {/* White Teeth Sticking Out */}
            <polygon points="55,100 58,107 61,100" fill="#ffffff" />
            <polygon points="68,102 71,109 74,102" fill="#ffffff" />
            <polygon points="82,103 85,110 88,103" fill="#ffffff" />
            <polygon points="96,101 99,107 102,101" fill="#ffffff" />
            {/* Big Expressive Eyes Looking Up */}
            <circle cx="105" cy="62" r="14" fill="#f8fafc" stroke="#166534" strokeWidth="2" />
            <circle cx="108" cy="58" r="8" fill="#15803d" />
            <circle cx="108" cy="58" r="5" fill="#0f172a" />
            <circle cx="106" cy="55" r="2" fill="#ffffff" />
            <circle cx="128" cy="66" r="12" fill="#f8fafc" stroke="#166534" strokeWidth="2" />
            <circle cx="130" cy="62" r="7" fill="#15803d" />
            <circle cx="130" cy="62" r="4" fill="#0f172a" />
            <circle cx="128" cy="59" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 8. Iron Claw (Majestic flying bald eagle with spread wings & golden talons)
      case "pet-iron-claw":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Massive Spread Wings */}
            <path d="M90 100 L30 30 Q20 50 15 80 Q30 110 80 125 Z" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            <path d="M110 100 L170 30 Q180 50 185 80 Q170 110 120 125 Z" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            {/* Wing Feather Details */}
            <path d="M20 70 L50 85 M25 90 L60 100 M180 70 L150 85 M175 90 L140 100" stroke="#92400e" strokeWidth="2" />
            {/* Eagle Body */}
            <ellipse cx="100" cy="120" rx="26" ry="32" fill="#92400e" stroke="#451a03" strokeWidth="2" />
            {/* White Tail Feathers */}
            <polygon points="90,145 100,175 110,145 120,175 100,180 80,175" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Fierce White Head */}
            <path d="M82 95 Q80 60 100 55 Q120 60 118 95 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            {/* Sharp Curved Golden Beak */}
            <path d="M92 78 Q100 82 108 78 Q105 100 95 92 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
            {/* Golden Fierce Eye */}
            <circle cx="94" cy="70" r="5" fill="#f59e0b" />
            <circle cx="94" cy="70" r="2.5" fill="#0f172a" />
            <circle cx="93" cy="69" r="1" fill="#ffffff" />
            {/* Sharp Yellow Talons */}
            <path d="M82 145 L75 165 M86 145 L85 168 M90 145 L95 165" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
            <path d="M118 145 L115 165 M114 145 L115 168 M110 145 L105 165" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      // 9. Night Baron (Adorable cartoon black bat with wide scalloped wings)
      case "pet-night-baron":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Scalloped Bat Wings Outstretched */}
            <path d="M90 110 Q40 55 15 65 Q25 95 35 115 Q55 125 70 120 Q85 130 90 125 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <path d="M110 110 Q160 55 185 65 Q175 95 165 115 Q145 125 130 120 Q115 130 110 125 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            {/* Wing Struts */}
            <path d="M15 65 Q45 85 85 110 M35 115 Q55 110 85 115 M185 65 Q155 85 115 110 M165 115 Q145 110 115 115" stroke="#334155" strokeWidth="1.5" />
            {/* Fluffy Bat Body */}
            <ellipse cx="100" cy="120" rx="24" ry="28" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            {/* Pointy Bat Ears */}
            <polygon points="82,85 70,45 92,65" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <polygon points="76,75 72,52 86,65" fill="#f43f5e" opacity="0.6" />
            <polygon points="118,85 130,45 108,65" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <polygon points="124,75 128,52 114,65" fill="#f43f5e" opacity="0.6" />
            {/* Round Bat Head */}
            <circle cx="100" cy="90" r="26" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            {/* Huge Shiny Black Eyes */}
            <circle cx="88" cy="88" r="9" fill="#0f172a" />
            <circle cx="86" cy="85" r="3.5" fill="#ffffff" />
            <circle cx="90" cy="90" r="1.5" fill="#ffffff" />
            <circle cx="112" cy="88" r="9" fill="#0f172a" />
            <circle cx="110" cy="85" r="3.5" fill="#ffffff" />
            <circle cx="114" cy="90" r="1.5" fill="#ffffff" />
            {/* Cute Snout & Tiny Fangs */}
            <ellipse cx="100" cy="98" rx="4" ry="3" fill="#0f172a" />
            <path d="M96 102 Q100 106 104 102" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="97,102 98,105 99,102" fill="#ffffff" />
            <polygon points="101,102 102,105 103,102" fill="#ffffff" />
          </svg>
        );

      // 10. Gold Fang (Bold graphic roaring tiger head facing forward)
      case "pet-gold-fang":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Tiger Head Base */}
            <path d="M50 70 Q100 35 150 70 Q170 110 150 160 Q100 185 50 160 Q30 110 50 70 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
            {/* White Fur Ruff & Cheeks */}
            <path d="M45 110 Q25 130 50 150 Q75 145 65 120 Z" fill="#f8fafc" />
            <path d="M155 110 Q175 130 150 150 Q125 145 135 120 Z" fill="#f8fafc" />
            {/* Bold Black Tiger Stripes */}
            <polygon points="100,50 96,68 104,68" fill="#0f172a" />
            <polygon points="80,55 86,70 76,68" fill="#0f172a" />
            <polygon points="120,55 114,70 124,68" fill="#0f172a" />
            <polygon points="55,85 75,90 60,95" fill="#0f172a" />
            <polygon points="145,85 125,90 140,95" fill="#0f172a" />
            {/* Glowing Orange Eyes */}
            <ellipse cx="78" cy="90" rx="9" ry="6" fill="#f97316" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="78" cy="90" rx="3" ry="5" fill="#0f172a" />
            <ellipse cx="122" cy="90" rx="9" ry="6" fill="#f97316" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="122" cy="90" rx="3" ry="5" fill="#0f172a" />
            {/* Open Roaring Jaw */}
            <path d="M75 115 Q100 105 125 115 Q130 160 100 168 Q70 160 75 115 Z" fill="#7f1d1d" stroke="#0f172a" strokeWidth="2" />
            {/* Red Tongue */}
            <path d="M90 145 Q100 135 110 145 Q105 160 95 160 Z" fill="#ef4444" />
            {/* Sharp White Roaring Fangs */}
            <polygon points="78,115 84,132 88,115" fill="#f8fafc" />
            <polygon points="122,115 116,132 112,115" fill="#f8fafc" />
            <polygon points="84,152 88,138 92,152" fill="#f8fafc" />
            <polygon points="116,152 112,138 108,152" fill="#f8fafc" />
          </svg>
        );

      // 11. Cursed Pup (Cute brown puppy sitting with floppy ears and tongue out)
      case "pet-cursed-pup":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Wagging Tail */}
            <path d="M140 145 Q170 140 165 160 Q150 165 135 155 Z" fill="#b45309" />
            {/* Pup Body */}
            <ellipse cx="100" cy="138" rx="38" ry="40" fill="#d97706" stroke="#92400e" strokeWidth="2.5" />
            {/* Cream Chest */}
            <path d="M90 115 Q100 110 110 115 Q120 140 100 145 Q80 140 90 115 Z" fill="#fef3c7" />
            {/* Paws */}
            <ellipse cx="78" cy="172" rx="12" ry="8" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
            <ellipse cx="122" cy="172" rx="12" ry="8" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
            {/* Floppy Brown Ears */}
            <ellipse cx="56" cy="90" rx="16" ry="30" fill="#92400e" stroke="#78350f" strokeWidth="2" transform="rotate(15 56 90)" />
            <ellipse cx="144" cy="90" rx="16" ry="30" fill="#92400e" stroke="#78350f" strokeWidth="2" transform="rotate(-15 144 90)" />
            {/* Pup Head */}
            <circle cx="100" cy="85" r="36" fill="#d97706" stroke="#92400e" strokeWidth="2.5" />
            {/* Big Shiny Dark Eyes */}
            <circle cx="82" cy="78" r="9" fill="#0f172a" />
            <circle cx="80" cy="75" r="3.5" fill="#ffffff" />
            <circle cx="118" cy="78" r="9" fill="#0f172a" />
            <circle cx="116" cy="75" r="3.5" fill="#ffffff" />
            {/* Rosy Cheeks */}
            <circle cx="74" cy="90" r="5" fill="#fda4af" />
            <circle cx="126" cy="90" r="5" fill="#fda4af" />
            {/* Black Nose */}
            <ellipse cx="100" cy="88" rx="6" ry="4" fill="#0f172a" />
            {/* Happy Open Smile & Tongue */}
            <path d="M92 95 Q100 108 108 95 Z" fill="#0f172a" />
            <path d="M96 98 Q100 108 104 98" fill="#f43f5e" />
          </svg>
        );

      // 12. Old Emperor (Cute green baby turtle standing on all four feet)
      case "pet-old-emperor":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Green Shell Domed Body */}
            <path d="M55 135 Q50 70 115 70 Q160 70 165 135 Z" fill="#15803d" stroke="#166534" strokeWidth="3" />
            {/* Shell Scutes Pattern */}
            <polygon points="105,80 130,92 125,115 100,115 90,95" fill="#166534" stroke="#22c55e" strokeWidth="2" />
            <polygon points="75,100 95,95 100,115 80,125 65,115" fill="#166534" stroke="#22c55e" strokeWidth="2" />
            {/* Yellow Underside Plastron */}
            <ellipse cx="125" cy="140" rx="20" ry="16" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            {/* Legs */}
            <ellipse cx="70" cy="165" rx="14" ry="9" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
            <ellipse cx="145" cy="165" rx="14" ry="9" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
            <ellipse cx="100" cy="168" rx="16" ry="10" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
            {/* Cute Green Turtle Head */}
            <circle cx="120" cy="65" r="28" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
            {/* Huge Shiny Eye */}
            <circle cx="132" cy="60" r="11" fill="#0f172a" />
            <circle cx="129" cy="56" r="4" fill="#ffffff" />
            <circle cx="135" cy="63" r="1.5" fill="#ffffff" />
            {/* Gentle Smile */}
            <path d="M120 78 Q135 84 144 72" fill="none" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      // 13. Shadow Monk (Wide grinning ginger/orange tabby cat head close-up)
      case "pet-shadow-monk":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Pointy Cat Ears */}
            <polygon points="60,70 40,25 80,45" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
            <polygon points="52,60 46,36 72,48" fill="#fda4af" />
            <polygon points="140,70 160,25 120,45" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
            <polygon points="148,60 154,36 128,48" fill="#fda4af" />
            {/* Ginger Cat Head */}
            <ellipse cx="100" cy="95" rx="48" ry="42" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
            {/* Big Wide-Set Yellow Eyes */}
            <ellipse cx="72" cy="78" rx="14" ry="16" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <ellipse cx="72" cy="78" rx="3.5" ry="12" fill="#0f172a" />
            <circle cx="70" cy="72" r="2" fill="#ffffff" />
            <ellipse cx="128" cy="78" rx="14" ry="16" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <ellipse cx="128" cy="78" rx="3.5" ry="12" fill="#0f172a" />
            <circle cx="126" cy="72" r="2" fill="#ffffff" />
            {/* Pink Nose */}
            <polygon points="92,94 108,94 100,102" fill="#f43f5e" />
            {/* Massive Ecstatic Grin with Sharp Little Teeth */}
            <path d="M60 102 Q100 95 140 102 Q145 145 100 148 Q55 145 60 102 Z" fill="#090d16" stroke="#9a3412" strokeWidth="2" />
            {/* Sharp Cat Teeth */}
            <polygon points="68,105 72,118 76,105" fill="#ffffff" />
            <polygon points="80,105 84,112 88,105" fill="#ffffff" />
            <polygon points="92,105 96,112 100,105" fill="#ffffff" />
            <polygon points="104,105 108,112 112,105" fill="#ffffff" />
            <polygon points="116,105 120,112 124,105" fill="#ffffff" />
            <polygon points="128,105 132,118 136,105" fill="#ffffff" />
            {/* Whiskers */}
            <line x1="65" y1="96" x2="20" y2="88" stroke="#f8fafc" strokeWidth="1.5" />
            <line x1="65" y1="104" x2="18" y2="108" stroke="#f8fafc" strokeWidth="1.5" />
            <line x1="135" y1="96" x2="180" y2="88" stroke="#f8fafc" strokeWidth="1.5" />
            <line x1="135" y1="104" x2="182" y2="108" stroke="#f8fafc" strokeWidth="1.5" />
          </svg>
        );

      // 14. Jungle Lord (3D muscular friendly gorilla standing in jungle)
      case "pet-jungle-lord":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Gorilla Muscular Body */}
            <ellipse cx="100" cy="130" rx="48" ry="46" fill="#57534e" stroke="#292524" strokeWidth="2.5" />
            {/* Smooth Beige Belly */}
            <ellipse cx="100" cy="136" rx="28" ry="32" fill="#d6d3d1" />
            <circle cx="100" cy="145" r="2" fill="#78716c" />
            {/* Strong Arms */}
            <ellipse cx="50" cy="130" rx="16" ry="32" fill="#44403c" stroke="#292524" strokeWidth="2" />
            <ellipse cx="150" cy="130" rx="16" ry="32" fill="#44403c" stroke="#292524" strokeWidth="2" />
            {/* Standing Feet */}
            <ellipse cx="78" cy="178" rx="16" ry="8" fill="#292524" />
            <ellipse cx="122" cy="178" rx="16" ry="8" fill="#292524" />
            {/* Gorilla Head */}
            <path d="M75 90 Q100 45 125 90 Q130 110 100 115 Q70 110 75 90 Z" fill="#44403c" stroke="#292524" strokeWidth="2" />
            {/* Beige Face Mask */}
            <ellipse cx="100" cy="85" rx="24" ry="20" fill="#d6d3d1" />
            {/* Kind Dark Eyes */}
            <circle cx="90" cy="78" r="6" fill="#0f172a" />
            <circle cx="89" cy="76" r="2" fill="#ffffff" />
            <circle cx="110" cy="78" r="6" fill="#0f172a" />
            <circle cx="109" cy="76" r="2" fill="#ffffff" />
            {/* Nostrils & Friendly Smile */}
            <ellipse cx="96" cy="88" rx="3" ry="2" fill="#44403c" />
            <ellipse cx="104" cy="88" rx="3" ry="2" fill="#44403c" />
            <path d="M90 96 Q100 104 110 96" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );

      // 15. Tiny Tyrant (Chubby hamster wearing round glasses holding a hazelnut)
      case "pet-tiny-tyrant":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Hamster Round Fluffy Body */}
            <ellipse cx="100" cy="125" rx="55" ry="50" fill="#fed7aa" stroke="#c2410c" strokeWidth="2.5" />
            <ellipse cx="100" cy="135" rx="38" ry="34" fill="#ffffff" />
            {/* Tiny Ears */}
            <circle cx="68" cy="55" r="16" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
            <circle cx="68" cy="55" r="9" fill="#fda4af" />
            <circle cx="132" cy="55" r="16" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
            <circle cx="132" cy="55" r="9" fill="#fda4af" />
            {/* Dark Head Stripe */}
            <polygon points="100,55 94,75 106,75" fill="#7c2d12" />
            {/* Round Glasses */}
            <circle cx="78" cy="82" r="16" fill="#ffffff" opacity="0.4" stroke="#0f172a" strokeWidth="3.5" />
            <circle cx="122" cy="82" r="16" fill="#ffffff" opacity="0.4" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="94" y1="82" x2="106" y2="82" stroke="#0f172a" strokeWidth="3.5" />
            {/* Dark Eyes Behind Glasses */}
            <circle cx="78" cy="82" r="7" fill="#0f172a" />
            <circle cx="76" cy="80" r="2.5" fill="#ffffff" />
            <circle cx="122" cy="82" r="7" fill="#0f172a" />
            <circle cx="120" cy="80" r="2.5" fill="#ffffff" />
            {/* Pink Nose & Teeth */}
            <ellipse cx="100" cy="94" rx="4" ry="3" fill="#fb7185" />
            <rect x="98" y="97" width="4" height="4" fill="#ffffff" stroke="#0f172a" strokeWidth="0.8" />
            {/* Holding Brown Hazelnut */}
            <ellipse cx="100" cy="122" rx="14" ry="16" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
            <path d="M86 112 Q100 106 114 112 Z" fill="#d97706" />
            {/* Tiny Pink Paws */}
            <ellipse cx="88" cy="122" rx="6" ry="5" fill="#fda4af" />
            <ellipse cx="112" cy="122" rx="6" ry="5" fill="#fda4af" />
            {/* Feet */}
            <ellipse cx="78" cy="176" rx="10" ry="5" fill="#fda4af" />
            <ellipse cx="122" cy="176" rx="10" ry="5" fill="#fda4af" />
          </svg>
        );

      // 16. Bone King (Cheerful spotted hyena with golden mohawk mane in savanna)
      case "pet-bone-king":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Spiky Blond Mohawk Mane */}
            <path d="M85 30 L95 15 L105 32 L115 18 L125 35 L120 70 L85 70 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            {/* Hyena Long Neck with Spots */}
            <path d="M80 160 L85 90 L125 90 L135 160 Z" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
            <circle cx="95" cy="115" r="4" fill="#78350f" />
            <circle cx="115" cy="125" r="3.5" fill="#78350f" />
            <circle cx="102" cy="142" r="4" fill="#78350f" />
            {/* Large Rounded Ears */}
            <circle cx="65" cy="62" r="18" fill="#d97706" stroke="#78350f" strokeWidth="2" />
            <circle cx="65" cy="62" r="11" fill="#fed7aa" />
            <circle cx="140" cy="62" r="18" fill="#d97706" stroke="#78350f" strokeWidth="2" />
            <circle cx="140" cy="62" r="11" fill="#fed7aa" />
            {/* Hyena Head */}
            <ellipse cx="100" cy="85" rx="32" ry="28" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
            {/* Big Wide Eyes */}
            <circle cx="85" cy="78" r="9" fill="#f8fafc" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="85" cy="78" r="5" fill="#78350f" />
            <circle cx="83" cy="76" r="1.5" fill="#ffffff" />
            <circle cx="115" cy="78" r="9" fill="#f8fafc" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="115" cy="78" r="5" fill="#78350f" />
            <circle cx="113" cy="76" r="1.5" fill="#ffffff" />
            {/* Dark Snout */}
            <ellipse cx="100" cy="94" rx="12" ry="9" fill="#78350f" />
            {/* Wide Open Grinning Mouth with Tongue */}
            <path d="M86 102 Q100 118 114 102 Z" fill="#0f172a" />
            <path d="M92 106 Q100 116 108 106" fill="#f43f5e" />
          </svg>
        );

      // 17. Silk Serpent (Coiled green viper with wide open jaws & fangs)
      case "pet-silk-serpent":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* S-Coiled Green Body */}
            <path d="M60 110 C30 80 80 50 120 70 C160 90 150 140 100 140 C50 140 50 170 90 180 C130 185 150 165 150 165" fill="none" stroke="#22c55e" strokeWidth="18" strokeLinecap="round" />
            {/* Black Zigzag Pattern */}
            <path d="M60 110 C30 80 80 50 120 70 C160 90 150 140 100 140 C50 140 50 170 90 180" fill="none" stroke="#0f172a" strokeWidth="4" strokeDasharray="6,6" />
            {/* Tail Rattle */}
            <ellipse cx="152" cy="165" rx="5" ry="8" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            {/* Striking Snake Head */}
            <path d="M85 55 Q115 35 125 55 Q135 85 95 85 Z" fill="#15803d" stroke="#0f172a" strokeWidth="2.5" />
            {/* Gaping Red Mouth */}
            <polygon points="90,62 120,62 110,80" fill="#991b1b" />
            {/* Long Sharp White Fangs */}
            <polygon points="95,62 97,74 99,62" fill="#ffffff" />
            <polygon points="112,62 114,74 116,62" fill="#ffffff" />
            {/* Snake Eye with Slit */}
            <circle cx="108" cy="48" r="5" fill="#facc15" />
            <line x1="108" y1="44" x2="108" y2="52" stroke="#0f172a" strokeWidth="2" />
          </svg>
        );

      // 18. Marble Lion (Distinguished lion with big fluffy mane, glasses and tie)
      case "pet-marble-lion":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Huge Fluffy Lion Mane */}
            <path d="M100 20 Q145 20 165 55 Q185 95 165 135 Q145 175 100 175 Q55 175 35 135 Q15 95 35 55 Q55 20 100 20 Z" fill="#d97706" stroke="#92400e" strokeWidth="3" />
            {/* Blue Collared Uniform & Striped Tie */}
            <path d="M75 155 L100 175 L125 155 L135 190 L65 190 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <polygon points="95,160 105,160 102,188 98,188" fill="#b91c1c" stroke="#f59e0b" strokeWidth="1.5" />
            {/* Lion Face */}
            <ellipse cx="100" cy="95" rx="34" ry="30" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            {/* Thick Black Rectangular Glasses */}
            <rect x="68" y="75" width="28" height="20" rx="4" fill="#ffffff" opacity="0.3" stroke="#0f172a" strokeWidth="3.5" />
            <rect x="104" y="75" width="28" height="20" rx="4" fill="#ffffff" opacity="0.3" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="96" y1="84" x2="104" y2="84" stroke="#0f172a" strokeWidth="3.5" />
            {/* Wise Amber Eyes */}
            <circle cx="82" cy="85" r="6" fill="#78350f" />
            <circle cx="80" cy="83" r="2" fill="#ffffff" />
            <circle cx="118" cy="85" r="6" fill="#78350f" />
            <circle cx="116" cy="83" r="2" fill="#ffffff" />
            {/* White Muzzle & Beard */}
            <ellipse cx="100" cy="110" rx="18" ry="14" fill="#fef3c7" />
            <polygon points="93,102 107,102 100,110" fill="#78350f" />
            <path d="M100 118 L100 128" stroke="#78350f" strokeWidth="2" />
          </svg>
        );

      // 19. Feral Prince (Adorable sitting red fox with bushy white-tipped tail)
      case "pet-feral-prince":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Big Bushy Tail with White Tip */}
            <path d="M130 145 Q175 140 170 95 Q150 110 135 130 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            <path d="M160 102 Q175 95 170 120 Z" fill="#ffffff" />
            {/* Fox Body */}
            <ellipse cx="95" cy="135" rx="28" ry="34" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            {/* White Chest */}
            <path d="M85 110 Q95 105 105 110 Q110 140 95 145 Q80 140 85 110 Z" fill="#ffffff" />
            {/* Front Black-Sock Paws */}
            <path d="M82 135 L82 175" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
            <path d="M108 135 L108 175" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
            {/* Pointy Fox Ears with Black Tips */}
            <polygon points="65,70 50,25 85,45" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            <polygon points="58,45 50,25 68,35" fill="#0f172a" />
            <polygon points="60,60 56,38 78,50" fill="#ffffff" />
            <polygon points="125,70 140,25 105,45" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            <polygon points="132,45 140,25 122,35" fill="#0f172a" />
            <polygon points="130,60 134,38 112,50" fill="#ffffff" />
            {/* Fox Head */}
            <polygon points="55,75 95,115 135,75 95,50" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            {/* White Cheeks */}
            <polygon points="58,76 95,114 75,76" fill="#ffffff" />
            <polygon points="132,76 95,114 115,76" fill="#ffffff" />
            {/* Bright Amber Eyes */}
            <ellipse cx="78" cy="74" rx="8" ry="10" fill="#78350f" />
            <circle cx="76" cy="71" r="3" fill="#ffffff" />
            <ellipse cx="112" cy="74" rx="8" ry="10" fill="#78350f" />
            <circle cx="110" cy="71" r="3" fill="#ffffff" />
            {/* Black Nose */}
            <circle cx="95" cy="112" r="4" fill="#0f172a" />
          </svg>
        );

      // 20. Ancient Nuisance (White cartoon goose with orange bill & webbed feet)
      case "pet-ancient-nuisance":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            {/* Goose Body */}
            <ellipse cx="110" cy="135" rx="42" ry="34" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
            {/* Feather Wing Contours */}
            <path d="M90 120 Q120 120 140 140 Q110 150 85 135 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Orange Webbed Feet */}
            <path d="M85 160 L80 180 L95 180 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
            <path d="M115 160 L110 180 L128 180 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
            {/* Elegant S-Curve Neck */}
            <path d="M90 135 Q75 80 85 60 Q95 80 102 135 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            {/* Goose Head */}
            <circle cx="82" cy="55" r="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            {/* Black Basal Knob & Orange Bill */}
            <ellipse cx="70" cy="56" rx="4" ry="6" fill="#0f172a" />
            <path d="M68 53 L45 62 L66 65 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
            {/* Blue Eye */}
            <circle cx="84" cy="52" r="4.5" fill="#0284c7" />
            <circle cx="84" cy="52" r="2.5" fill="#0f172a" />
            <circle cx="83" cy="50" r="1" fill="#ffffff" />
          </svg>
        );

      // 21. Ember Dragon
      case "pet-ember-dragon":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M35 100 Q15 45 70 55 Q50 95 72 125 Z" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2" />
            <path d="M165 100 Q185 45 130 55 Q150 95 128 125 Z" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2" />
            <ellipse cx="100" cy="135" rx="36" ry="40" fill="#dc2626" stroke="#991b1b" strokeWidth="2.5" />
            <ellipse cx="100" cy="140" rx="22" ry="26" fill="#fbbf24" opacity="0.9" />
            <path d="M75 55 Q65 25 50 30 Q65 45 78 58 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            <path d="M125 55 Q135 25 150 30 Q135 45 122 58 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            <path d="M70 75 Q100 45 130 75 Q125 110 100 110 Q75 110 70 75 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
            <circle cx="85" cy="75" r="6" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
            <circle cx="115" cy="75" r="6" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
            <circle cx="85" cy="75" r="2.5" fill="#7f1d1d" />
            <circle cx="115" cy="75" r="2.5" fill="#7f1d1d" />
            <path d="M92 95 Q100 115 108 95 Q104 125 96 125 Z" fill="#f97316" />
            <circle cx="90" cy="120" r="3" fill="#fef08a" />
            <circle cx="110" cy="115" r="2" fill="#f97316" />
          </svg>
        );

      // 22. Storm Phoenix
      case "pet-storm-phoenix":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M100 150 Q65 190 55 160 Q85 145 100 135 Z" fill="#06b6d4" stroke="#0891b2" strokeWidth="1.5" />
            <path d="M100 150 Q135 190 145 160 Q115 145 100 135 Z" fill="#06b6d4" stroke="#0891b2" strokeWidth="1.5" />
            <path d="M20 75 Q60 35 90 85 Q40 110 20 75 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            <path d="M180 75 Q140 35 110 85 Q160 110 180 75 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            <ellipse cx="100" cy="120" rx="24" ry="36" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <path d="M100 40 Q85 15 90 50 Q100 20 105 50 Q115 15 100 40 Z" fill="#06b6d4" stroke="#0891b2" strokeWidth="1.5" />
            <ellipse cx="100" cy="65" rx="20" ry="22" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2" />
            <polygon points="94,70 106,70 100,85" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <circle cx="92" cy="62" r="4" fill="#0f172a" />
            <circle cx="108" cy="62" r="4" fill="#0f172a" />
            <circle cx="91" cy="60" r="1.5" fill="#ffffff" />
            <circle cx="107" cy="60" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 23. Shadow Griffin
      case "pet-shadow-griffin":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M20 70 Q55 25 85 80 Q45 105 20 70 Z" fill="#4c1d95" stroke="#3b0764" strokeWidth="2" />
            <path d="M180 70 Q145 25 115 80 Q155 105 180 70 Z" fill="#4c1d95" stroke="#3b0764" strokeWidth="2" />
            <ellipse cx="100" cy="135" rx="36" ry="32" fill="#1e1b4b" stroke="#312e81" strokeWidth="2" />
            <path d="M75 80 Q100 45 125 80 Q100 105 75 80 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
            <path d="M92 78 Q100 78 108 85 Q100 105 92 85 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="88" cy="72" r="5" fill="#a855f7" />
            <circle cx="112" cy="72" r="5" fill="#a855f7" />
            <circle cx="87" cy="70" r="1.5" fill="#ffffff" />
            <circle cx="111" cy="70" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 24. Frost Wyvern
      case "pet-frost-wyvern":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M20 80 Q60 30 85 85 Q40 115 20 80 Z" fill="#67e8f9" opacity="0.85" stroke="#0891b2" strokeWidth="2" />
            <path d="M180 80 Q140 30 115 85 Q160 115 180 80 Z" fill="#67e8f9" opacity="0.85" stroke="#0891b2" strokeWidth="2" />
            <ellipse cx="100" cy="130" rx="30" ry="36" fill="#a5f3fc" stroke="#0891b2" strokeWidth="2" />
            <path d="M78 50 L60 20 L84 45 Z" fill="#cff" stroke="#0891b2" strokeWidth="1.5" />
            <path d="M122 50 L140 20 L116 45 Z" fill="#cff" stroke="#0891b2" strokeWidth="1.5" />
            <polygon points="75,70 125,70 100,105" fill="#a5f3fc" stroke="#0891b2" strokeWidth="2" />
            <circle cx="88" cy="72" r="4.5" fill="#0284c7" />
            <circle cx="112" cy="72" r="4.5" fill="#0284c7" />
            <ellipse cx="100" cy="115" rx="14" ry="8" fill="#e0f2fe" opacity="0.7" />
          </svg>
        );

      // 25. Void Kraken
      case "pet-void-kraken":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <circle cx="100" cy="100" r="75" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="8 6" opacity="0.6" />
            <path d="M55 115 Q25 145 20 125 Q40 105 65 110 Z" fill="#6b21a8" stroke="#581c87" strokeWidth="1.5" />
            <path d="M145 115 Q175 145 180 125 Q160 105 135 110 Z" fill="#6b21a8" stroke="#581c87" strokeWidth="1.5" />
            <path d="M75 125 Q55 170 70 175 Q85 155 85 130 Z" fill="#6b21a8" stroke="#581c87" strokeWidth="1.5" />
            <path d="M125 125 Q145 170 130 175 Q115 155 115 130 Z" fill="#6b21a8" stroke="#581c87" strokeWidth="1.5" />
            <ellipse cx="100" cy="85" rx="42" ry="48" fill="#7e22ce" stroke="#581c87" strokeWidth="2.5" />
            <ellipse cx="80" cy="85" rx="8" ry="10" fill="#c084fc" />
            <ellipse cx="120" cy="85" rx="8" ry="10" fill="#c084fc" />
            <circle cx="80" cy="85" r="3" fill="#ffffff" />
            <circle cx="120" cy="85" r="3" fill="#ffffff" />
          </svg>
        );

      // 26. Moon Kirin
      case "pet-moon-kirin":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M35 165 Q60 145 90 160 Q120 145 165 165 L165 185 L35 185 Z" fill="#e0e7ff" opacity="0.7" />
            <ellipse cx="100" cy="125" rx="34" ry="32" fill="#c7d2fe" stroke="#6366f1" strokeWidth="2" />
            <path d="M85 55 Q70 25 55 35 Q75 45 88 60 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <path d="M115 55 Q130 25 145 35 Q125 45 112 60 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <ellipse cx="100" cy="80" rx="24" ry="26" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="88" cy="78" r="4.5" fill="#312e81" />
            <circle cx="112" cy="78" r="4.5" fill="#312e81" />
            <circle cx="87" cy="76" r="1.5" fill="#ffffff" />
            <circle cx="111" cy="76" r="1.5" fill="#ffffff" />
            <path d="M110 55 Q145 60 130 90 Z" fill="#818cf8" opacity="0.8" />
          </svg>
        );

      // 27. Inferno Basilisk
      case "pet-inferno-basilisk":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M45 150 Q100 185 155 150 Q135 120 100 135 Q65 120 45 150 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
            <polygon points="100,30 88,60 112,60" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
            <path d="M65 75 Q100 45 135 75 Q125 105 100 110 Q75 105 65 75 Z" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
            <ellipse cx="84" cy="72" rx="6" ry="8" fill="#fef08a" />
            <ellipse cx="116" cy="72" rx="6" ry="8" fill="#fef08a" />
            <line x1="84" y1="67" x2="84" y2="77" stroke="#7f1d1d" strokeWidth="2" />
            <line x1="116" y1="67" x2="116" y2="77" stroke="#7f1d1d" strokeWidth="2" />
          </svg>
        );

      // 28. Thunder Roc
      case "pet-thunder-roc":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <polygon points="100,10 115,55 92,55 110,100 78,65 96,65" fill="#fef08a" opacity="0.4" />
            <path d="M15 75 Q60 30 90 85 Q40 105 15 75 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
            <path d="M185 75 Q140 30 110 85 Q160 105 185 75 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
            <ellipse cx="100" cy="125" rx="30" ry="35" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
            <ellipse cx="100" cy="70" rx="22" ry="22" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
            <polygon points="92,72 108,72 100,92" fill="#ca8a04" stroke="#854d0e" strokeWidth="1" />
            <circle cx="90" cy="65" r="4" fill="#0f172a" />
            <circle cx="110" cy="65" r="4" fill="#0f172a" />
            <circle cx="89" cy="63" r="1.5" fill="#ffffff" />
            <circle cx="109" cy="63" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 29. Dread Chimera
      case "pet-dread-chimera":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="135" rx="42" ry="32" fill="#991b1b" stroke="#7f1d1d" strokeWidth="2" />
            <ellipse cx="60" cy="75" rx="16" ry="18" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <path d="M52 60 Q42 40 35 50 Z" fill="#94a3b8" />
            <path d="M140 130 Q170 100 155 75 Q145 80 148 95 Z" fill="#16a34a" stroke="#15803d" strokeWidth="2" />
            <circle cx="155" cy="72" r="3" fill="#fef08a" />
            <ellipse cx="100" cy="85" rx="24" ry="24" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <circle cx="90" cy="80" r="4" fill="#78350f" />
            <circle cx="110" cy="80" r="4" fill="#78350f" />
            <circle cx="89" cy="78" r="1.5" fill="#ffffff" />
            <circle cx="109" cy="78" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 30. Blood Hydra
      case "pet-blood-hydra":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="165" rx="60" ry="15" fill="#e11d48" opacity="0.6" />
            <path d="M85 150 Q55 110 55 80" stroke="#be123c" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M115 150 Q145 110 145 80" stroke="#be123c" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M90 150 Q100 100 100 65" stroke="#be123c" strokeWidth="16" strokeLinecap="round" fill="none" />
            <ellipse cx="55" cy="75" rx="12" ry="14" fill="#e11d48" stroke="#881337" strokeWidth="2" />
            <ellipse cx="145" cy="75" rx="12" ry="14" fill="#e11d48" stroke="#881337" strokeWidth="2" />
            <ellipse cx="100" cy="60" rx="14" ry="16" fill="#e11d48" stroke="#881337" strokeWidth="2" />
            <circle cx="95" cy="58" r="3" fill="#fef08a" />
            <circle cx="105" cy="58" r="3" fill="#fef08a" />
            <circle cx="51" cy="73" r="2.5" fill="#fef08a" />
            <circle cx="141" cy="73" r="2.5" fill="#fef08a" />
          </svg>
        );

      // 31. Astral Serpent
      case "pet-astral-serpent":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M40 125 Q80 175 130 145 Q160 115 120 80 Q80 65 100 45" fill="none" stroke="#14b8a6" strokeWidth="18" strokeLinecap="round" />
            <circle cx="60" cy="140" r="3" fill="#ffffff" />
            <circle cx="100" cy="155" r="2.5" fill="#99f6e4" />
            <circle cx="135" cy="125" r="3" fill="#ffffff" />
            <ellipse cx="100" cy="40" rx="14" ry="12" fill="#0d9488" stroke="#115e59" strokeWidth="2" />
            <circle cx="95" cy="38" r="3" fill="#ccfbf1" />
            <circle cx="105" cy="38" r="3" fill="#ccfbf1" />
          </svg>
        );

      // 32. Obsidian Manticore
      case "pet-obsidian-manticore":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M25 75 Q55 35 85 80 Q50 100 25 75 Z" fill="#3b0764" stroke="#1e1b4b" strokeWidth="2" />
            <path d="M175 75 Q145 35 115 80 Q150 100 175 75 Z" fill="#3b0764" stroke="#1e1b4b" strokeWidth="2" />
            <ellipse cx="100" cy="130" rx="36" ry="32" fill="#18181b" stroke="#09090b" strokeWidth="2.5" />
            <path d="M130 140 Q175 120 160 70 Q140 50 148 65" fill="none" stroke="#27272a" strokeWidth="10" strokeLinecap="round" />
            <polygon points="148,50 156,62 148,70 140,62" fill="#a855f7" stroke="#7e22ce" strokeWidth="1" />
            <ellipse cx="100" cy="85" rx="26" ry="24" fill="#27272a" stroke="#09090b" strokeWidth="2" />
            <circle cx="90" cy="82" r="4.5" fill="#a855f7" />
            <circle cx="110" cy="82" r="4.5" fill="#a855f7" />
          </svg>
        );

      // 33. Golden Sphinx
      case "pet-golden-sphinx":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M20 165 Q100 145 180 165 L180 190 L20 190 Z" fill="#d97706" opacity="0.8" />
            <ellipse cx="100" cy="135" rx="42" ry="30" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
            <path d="M60 65 L140 65 L150 115 L125 110 L120 80 L80 80 L75 110 L50 115 Z" fill="#fbbf24" stroke="#1e3a8a" strokeWidth="2" />
            <ellipse cx="100" cy="82" rx="20" ry="22" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <ellipse cx="90" cy="80" rx="5" ry="4" fill="#78350f" />
            <ellipse cx="110" cy="80" rx="5" ry="4" fill="#78350f" />
          </svg>
        );

      // 34. Ancient Leviathan
      case "pet-ancient-leviathan":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M10 160 Q50 140 100 160 Q150 140 190 160 L190 190 L10 190 Z" fill="#0284c7" opacity="0.7" />
            <ellipse cx="100" cy="115" rx="58" ry="36" fill="#0891b2" stroke="#164e63" strokeWidth="2.5" />
            <ellipse cx="70" cy="115" rx="12" ry="8" fill="#22d3ee" opacity="0.8" />
            <ellipse cx="105" cy="120" rx="14" ry="9" fill="#22d3ee" opacity="0.8" />
            <path d="M100 78 Q90 40 70 30 M100 78 Q110 40 130 30" stroke="#a5f3fc" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="60" cy="110" r="4" fill="#0f172a" />
            <circle cx="59" cy="108" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 35. Cursed Cerberus
      case "pet-cursed-cerberus":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="135" rx="36" ry="30" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <rect x="75" y="105" width="50" height="10" rx="4" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
            <circle cx="65" cy="95" r="18" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <circle cx="135" cy="95" r="18" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <circle cx="100" cy="80" r="22" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="100" cy="90" rx="10" ry="8" fill="#334155" />
            <path d="M97 94 Q100 102 103 94 Z" fill="#f43f5e" />
            <circle cx="92" cy="76" r="3.5" fill="#ef4444" />
            <circle cx="108" cy="76" r="3.5" fill="#ef4444" />
            <circle cx="60" cy="92" r="3" fill="#ef4444" />
            <circle cx="130" cy="92" r="3" fill="#ef4444" />
          </svg>
        );

      // 36. Celestial Qilin
      case "pet-celestial-qilin":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="130" rx="34" ry="32" fill="#059669" stroke="#047857" strokeWidth="2.5" />
            <path d="M130 140 Q170 130 160 160 Q140 140 130 130 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <path d="M85 55 Q70 20 60 30 Q75 40 85 60 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            <path d="M115 55 Q130 20 140 30 Q125 40 115 60 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            <ellipse cx="100" cy="78" rx="22" ry="24" fill="#10b981" stroke="#047857" strokeWidth="2" />
            <circle cx="89" cy="75" r="4" fill="#064e3b" />
            <circle cx="111" cy="75" r="4" fill="#064e3b" />
            <circle cx="88" cy="73" r="1.5" fill="#ffffff" />
            <circle cx="110" cy="73" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 37. Doom Behemoth
      case "pet-doom-behemoth":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M45 140 Q100 95 155 140 Q140 175 100 175 Q60 175 45 140 Z" fill="#1c1917" stroke="#0c0a09" strokeWidth="3" />
            <path d="M70 130 L90 150 L110 135 M120 140 L135 160" stroke="#ef4444" strokeWidth="2.5" fill="none" />
            <polygon points="90,95 100,35 110,95" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <circle cx="82" cy="120" r="4" fill="#ef4444" />
            <circle cx="118" cy="120" r="4" fill="#ef4444" />
          </svg>
        );

      // 38. Frost Yeti
      case "pet-frost-yeti":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <circle cx="100" cy="115" r="50" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
            <path d="M65 115 Q100 130 135 115 L130 130 Q100 145 70 130 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            <ellipse cx="100" cy="95" rx="28" ry="22" fill="#e0f2fe" />
            <circle cx="88" cy="92" r="6" fill="#0369a1" />
            <circle cx="112" cy="92" r="6" fill="#0369a1" />
            <circle cx="86" cy="89" r="2" fill="#ffffff" />
            <circle cx="110" cy="89" r="2" fill="#ffffff" />
            <path d="M94 102 Q100 110 106 102 Z" fill="#0369a1" />
            <ellipse cx="100" cy="135" rx="8" ry="14" fill="#f43f5e" stroke="#991b1b" strokeWidth="1.5" />
          </svg>
        );

      // 39. Shadow Wendigo
      case "pet-shadow-wendigo":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="160" rx="55" ry="16" fill="#4338ca" opacity="0.6" />
            <ellipse cx="100" cy="125" rx="28" ry="34" fill="#1e1b4b" stroke="#312e81" strokeWidth="2" />
            <path d="M80 65 Q50 25 35 35 M50 40 Q40 15 30 25 M120 65 Q150 25 165 35 M150 40 Q160 15 170 25" stroke="#818cf8" strokeWidth="3" fill="none" strokeLinecap="round" />
            <polygon points="80,65 120,65 100,105" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="90" cy="75" r="4" fill="#06b6d4" />
            <circle cx="110" cy="75" r="4" fill="#06b6d4" />
          </svg>
        );

      // 40. Mystic Kitsune
      case "pet-mystic-kitsune":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M100 130 Q30 70 20 110 Q50 140 100 130 Z M100 130 Q170 70 180 110 Q150 140 100 130 Z M100 130 Q40 40 40 80 Z M100 130 Q160 40 160 80 Z M100 130 Q100 20 100 60 Z" fill="#ffffff" stroke="#f43f5e" strokeWidth="1.5" opacity="0.9" />
            <ellipse cx="100" cy="125" rx="26" ry="30" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
            <polygon points="75,65 60,25 90,45" fill="#ffffff" stroke="#f43f5e" strokeWidth="2" />
            <polygon points="125,65 140,25 110,45" fill="#ffffff" stroke="#f43f5e" strokeWidth="2" />
            <polygon points="65,70 100,105 135,70 100,50" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
            <ellipse cx="85" cy="70" rx="5" ry="7" fill="#f43f5e" />
            <ellipse cx="115" cy="70" rx="5" ry="7" fill="#f43f5e" />
            <circle cx="100" cy="40" r="4" fill="#38bdf8" />
          </svg>
        );

      // 41. Iron Golem
      case "pet-iron-golem":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <rect x="55" y="90" width="90" height="70" rx="10" fill="#475569" stroke="#1e293b" strokeWidth="3" />
            <polygon points="100,110 115,125 100,140 85,125" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <rect x="75" y="50" width="50" height="40" rx="6" fill="#64748b" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="85" y="65" width="30" height="6" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            <circle cx="135" cy="140" r="6" fill="#f43f5e" />
            <line x1="135" y1="146" x2="135" y2="160" stroke="#16a34a" strokeWidth="2" />
          </svg>
        );

      // 42. Phantom Banshee
      case "pet-phantom-banshee":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M70 120 Q100 180 130 120 Q110 160 100 180 Q90 160 70 120 Z" fill="#a5f3fc" opacity="0.8" stroke="#0891b2" strokeWidth="2" />
            <ellipse cx="100" cy="115" rx="28" ry="32" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2" />
            <path d="M60 60 Q100 20 140 60 Q120 40 100 45 Q80 40 60 60 Z" fill="#cbd5e1" />
            <ellipse cx="100" cy="72" rx="20" ry="22" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2" />
            <circle cx="90" cy="70" r="4" fill="#0891b2" />
            <circle cx="110" cy="70" r="4" fill="#0891b2" />
            <circle cx="100" cy="84" r="5" fill="#0891b2" />
          </svg>
        );

      // 43. Storm Thunderbird
      case "pet-storm-thunderbird":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M20 75 Q60 35 90 80 Q45 100 20 75 Z" fill="#d97706" stroke="#b45309" strokeWidth="2" />
            <path d="M180 75 Q140 35 110 80 Q155 100 180 75 Z" fill="#d97706" stroke="#b45309" strokeWidth="2" />
            <ellipse cx="100" cy="125" rx="30" ry="34" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <ellipse cx="100" cy="72" rx="22" ry="22" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <polygon points="90,50 100,20 110,50" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <polygon points="94,74 106,74 100,88" fill="#ca8a04" />
            <circle cx="90" cy="68" r="4" fill="#0f172a" />
            <circle cx="110" cy="68" r="4" fill="#0f172a" />
          </svg>
        );

      // 44. Dark Fenrir
      case "pet-dark-fenrir":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="130" rx="38" ry="34" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="75" y="105" width="50" height="12" rx="4" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <polygon points="60,75 95,115 130,75 95,50" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
            <ellipse cx="80" cy="72" rx="5" ry="7" fill="#ef4444" />
            <ellipse cx="110" cy="72" rx="5" ry="7" fill="#ef4444" />
            <circle cx="79" cy="70" r="1.5" fill="#ffffff" />
            <circle cx="109" cy="70" r="1.5" fill="#ffffff" />
            <polygon points="92,105 100,115 96,105" fill="#ffffff" />
            <polygon points="104,105 108,115 100,105" fill="#ffffff" />
          </svg>
        );

      // 45. Flame Salamander
      case "pet-flame-salamander":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M50 140 Q100 175 150 140 Q130 110 100 125 Q70 110 50 140 Z" fill="#f97316" stroke="#c2410c" strokeWidth="2.5" />
            <polygon points="80,110 85,95 90,110" fill="#ef4444" />
            <polygon points="100,105 105,88 110,105" fill="#ef4444" />
            <polygon points="120,110 125,95 130,110" fill="#ef4444" />
            <ellipse cx="100" cy="85" rx="26" ry="22" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
            <circle cx="88" cy="82" r="5" fill="#0f172a" />
            <circle cx="112" cy="82" r="5" fill="#0f172a" />
            <circle cx="87" cy="80" r="1.5" fill="#ffffff" />
            <circle cx="111" cy="80" r="1.5" fill="#ffffff" />
          </svg>
        );

      // 46. Abyssal Kraken
      case "pet-abyssal-kraken":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M60 115 Q30 150 45 165 Q65 145 75 120 Z" fill="#14b8a6" stroke="#0f766e" strokeWidth="2" />
            <path d="M100 125 Q100 175 110 175 Q115 145 110 125 Z" fill="#14b8a6" stroke="#0f766e" strokeWidth="2" />
            <path d="M140 115 Q170 150 155 165 Q135 145 125 120 Z" fill="#14b8a6" stroke="#0f766e" strokeWidth="2" />
            <circle cx="45" cy="140" r="3" fill="#99f6e4" />
            <circle cx="105" cy="150" r="3" fill="#99f6e4" />
            <circle cx="150" cy="140" r="3" fill="#99f6e4" />
            <circle cx="100" cy="85" r="42" fill="#0d9488" stroke="#115e59" strokeWidth="3" />
            <circle cx="85" cy="85" r="8" fill="#ccfbf1" />
            <circle cx="115" cy="85" r="8" fill="#ccfbf1" />
            <circle cx="85" cy="85" r="4" fill="#0f172a" />
            <circle cx="115" cy="85" r="4" fill="#0f172a" />
          </svg>
        );

      // 47. Crystal Unicorn
      case "pet-crystal-unicorn":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <ellipse cx="100" cy="130" rx="34" ry="32" fill="#ffffff" stroke="#f472b6" strokeWidth="2" />
            <polygon points="94,55 100,10 106,55" fill="#f472b6" stroke="#e11d48" strokeWidth="1.5" />
            <ellipse cx="100" cy="75" rx="22" ry="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="90" cy="72" r="4" fill="#831843" />
            <circle cx="110" cy="72" r="4" fill="#831843" />
            <path d="M110 50 Q145 60 130 95 Z" fill="#f472b6" opacity="0.8" />
          </svg>
        );

      // 48. Grim Gargoyle
      case "pet-grim-gargoyle":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <rect x="50" y="160" width="100" height="25" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="2" />
            <path d="M30 90 Q60 50 80 95 Q50 120 30 90 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <path d="M170 90 Q140 50 120 95 Q150 120 170 90 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <ellipse cx="100" cy="120" rx="28" ry="30" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <ellipse cx="100" cy="80" rx="20" ry="20" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <circle cx="92" cy="78" r="4" fill="#fef08a" />
            <circle cx="108" cy="78" r="4" fill="#fef08a" />
          </svg>
        );

      // 49. Moon Werewolf
      case "pet-moon-werewolf":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <circle cx="100" cy="100" r="70" fill="#e0e7ff" opacity="0.25" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M60 120 L70 90 L130 90 L140 120 L125 160 L75 160 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2.5" />
            <polygon points="65,70 100,105 135,70 100,45" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="85" cy="68" r="4" fill="#fbbf24" />
            <circle cx="115" cy="68" r="4" fill="#fbbf24" />
          </svg>
        );

      // 50. Eternal Pegasus
      case "pet-eternal-pegasus":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md select-none">
            <path d="M15 70 Q60 20 90 80 Q45 105 15 70 Z" fill="#ffffff" stroke="#fbbf24" strokeWidth="2.5" />
            <path d="M185 70 Q140 20 110 80 Q155 105 185 70 Z" fill="#ffffff" stroke="#fbbf24" strokeWidth="2.5" />
            <ellipse cx="100" cy="130" rx="36" ry="32" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <ellipse cx="100" cy="75" rx="22" ry="24" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="90" cy="72" r="4" fill="#0f172a" />
            <circle cx="110" cy="72" r="4" fill="#0f172a" />
            <path d="M110 50 Q145 60 130 95 Z" fill="#f59e0b" />
          </svg>
        );

      default:
        return (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-1 select-none overflow-hidden rounded-2xl">
            {/* Ambient Background Elemental Circle */}
            <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-amber-500/15 via-purple-500/15 to-cyan-500/15 border border-white/10 blur-sm animate-pulse" />
            
            {/* Glowing Icon Stage */}
            <div className="relative z-10 flex items-center justify-center w-16 h-16 sm:w-22 sm:h-22 rounded-2xl bg-slate-900/90 border border-white/15 shadow-2xl backdrop-blur-md group">
              <span className="text-4xl sm:text-5xl drop-shadow-[0_0_18px_rgba(255,255,255,0.5)] transition-transform duration-300 transform group-hover:scale-115">
                {petData.iconEmoji || "🐾"}
              </span>
              {/* Subtle Aura Orb */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-cyan-500/20 blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Subtle Elemental Badge */}
            <div className="relative z-10 mt-1.5 px-2 py-0.5 rounded-full bg-slate-950/90 border border-white/15 text-[9px] font-mono font-bold text-amber-300 uppercase tracking-wider shadow-sm">
              {petData.animal}
            </div>
          </div>
        );
    }
  };

  // Animated Wrapper for Pet Artwork
  const renderAnimatedArtwork = () => {
    if (!animated) return renderPetArtwork();

    return (
      <motion.div 
        className="w-full h-full flex items-center justify-center relative"
        animate={{ 
          y: [0, -5, 0],
          rotate: [0, 1, -1, 0],
          scale: [1, 1.02, 1]
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Soft Ambient Glowing Aura */}
        <motion.div 
          className="absolute inset-2 rounded-full bg-amber-400/10 blur-xl pointer-events-none"
          animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Floating Sparkle Particles */}
        <motion.div 
          className="absolute top-1 left-2 pointer-events-none text-amber-300/80"
          animate={{ y: [0, -4, 0], opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>
        
        <motion.div 
          className="absolute bottom-2 right-2 pointer-events-none text-cyan-300/80"
          animate={{ y: [0, -4, 0], opacity: [0.3, 0.8, 0.3], scale: [1, 0.7, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <Sparkles className="w-3 h-3" />
        </motion.div>

        {renderPetArtwork()}
      </motion.div>
    );
  };

  // 0. ROAMING COMPANION (Pure borderless vector art on transparent canvas for screen roaming)
  if (variant === "roam") {
    return (
      <div className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}>
        {renderPetArtwork()}
      </div>
    );
  }

  // 1. SHOULDER / AVATAR COMPANION (Clean portrait on avatar, NO rarity tags, NO crowns, NO text)
  if (variant === "shoulder") {
    return (
      <div 
        className="group relative flex items-center justify-center cursor-pointer pointer-events-auto"
        title={`${name} (${animal})`}
      >
        {/* Clean circular avatar container showcasing ONLY the large picture */}
        <div className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/90 border-2 ${borderGlow} flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-120 overflow-hidden p-0.5`}>
          <div className="w-full h-full flex items-center justify-center scale-110">
            {renderAnimatedArtwork()}
          </div>
        </div>

        {/* Minimal Hover Tooltip Popup */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center w-40 p-2 rounded-xl bg-slate-950/95 border border-slate-700/80 shadow-2xl backdrop-blur-md z-50 pointer-events-none text-left">
          <p className="text-xs font-bold text-white leading-tight">{name}</p>
          <p className="text-[10px] text-amber-400 font-semibold">{animal}</p>
          {quote && <p className="text-[9px] text-slate-300 mt-1 italic leading-snug">"{quote}"</p>}
        </div>
      </div>
    );
  }

  // 2. THUMBNAIL (Clean, large artwork preview with ZERO text overlays covering the picture)
  if (variant === "thumbnail") {
    return (
      <div className={`relative flex items-center justify-center rounded-2xl overflow-hidden bg-slate-950/90 border ${borderGlow} p-1 ${className}`}>
        <div className="w-full h-full flex items-center justify-center scale-105 transition-transform duration-200 hover:scale-115">
          {renderAnimatedArtwork()}
        </div>
      </div>
    );
  }

  // 3. FULL COLLECTIBLE CARD (Clean artwork presentation without tags over the picture)
  return (
    <div className={`relative flex flex-col rounded-3xl overflow-hidden bg-gradient-to-br ${bgGradient} border-2 ${borderGlow} ${compact ? "p-3 sm:p-3.5" : "p-4 sm:p-5"} ${className}`}>
      {/* Background ambient lights */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-start justify-between relative z-10">
        <div>
          <h3 className={`${compact ? "text-base font-black" : "text-lg sm:text-xl font-black"} text-white tracking-tight`}>{name}</h3>
          <p className={`${compact ? "text-[10px]" : "text-xs"} text-amber-400 font-bold uppercase tracking-wider mt-0.5`}>
            {animal} Companion
          </p>
        </div>
      </div>

      {/* Artwork Canvas - Perfectly sized and responsive */}
      <div className={`relative ${compact ? "my-2 w-28 h-28 sm:w-32 sm:h-32 p-1.5" : "my-3.5 w-36 h-36 sm:w-44 sm:h-44 p-2.5"} mx-auto flex items-center justify-center rounded-2xl bg-slate-950/80 border border-white/10 overflow-hidden shadow-inner`}>
        {renderAnimatedArtwork()}
      </div>

      {/* Description */}
      <div className={`relative z-10 bg-slate-950/70 rounded-xl ${compact ? "p-2.5 mb-2" : "p-3 mb-3"} border border-slate-800/80`}>
        <p className={`${compact ? "text-[11px]" : "text-xs"} text-slate-200 leading-relaxed font-medium`}>
          {description}
        </p>
        {quote && (
          <p className={`${compact ? "text-[10px] mt-1 pt-1" : "text-[11px] mt-1.5 pt-1.5"} text-amber-300 italic font-mono border-t border-slate-800`}>
            "{quote}"
          </p>
        )}
      </div>

      {/* Perks List */}
      {perks && perks.length > 0 && (
        <div className={`relative z-10 ${compact ? "space-y-0.5 mb-1" : "space-y-1 mb-2"}`}>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Perks:</p>
          <div className="flex flex-wrap gap-1.5">
            {perks.map((perk, idx) => (
              <span 
                key={idx}
                className={`px-2 py-0.5 rounded-lg bg-white/10 border border-white/15 ${compact ? "text-[9px]" : "text-[10px]"} font-semibold text-slate-200 flex items-center gap-1`}
              >
                <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                {perk}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Details Preview */}
      {showDetails && imagePrompt && (
        <div className="mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400 font-mono leading-normal bg-slate-950/40 p-2 rounded-lg">
          <span className="text-amber-400/90 font-bold block mb-0.5">Prompt Specs:</span>
          {imagePrompt}
        </div>
      )}
    </div>
  );
}
