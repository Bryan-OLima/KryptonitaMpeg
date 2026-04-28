import React from 'react';
import LoginForm from '../components/auth/LoginForm';
import PageTransition from '../components/shared/PageTransition';

/* ── Pixel-art cassette (matches reference logo) ─────────────────────── */
const CassetteSVG: React.FC = () => (
  <svg
    width="80"
    height="60"
    viewBox="0 0 80 60"
    xmlns="http://www.w3.org/2000/svg"
    className="image-pixelated drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]"
  >
    {/* Outer shell */}
    <rect x="0"  y="4"  width="80" height="52" rx="5" fill="#1e1008" />
    <rect x="2"  y="6"  width="76" height="48" rx="3" fill="#2e1a0c" />
    {/* Label stripes */}
    <rect x="6"  y="8"  width="68" height="30" fill="#8b3a00" />
    <rect x="6"  y="8"  width="68" height="9"  fill="#ff8c00" />
    <rect x="6"  y="17" width="68" height="12" fill="#c05800" />
    <rect x="6"  y="29" width="68" height="9"  fill="#6b2800" />
    {/* Left reel hole */}
    <circle cx="18" cy="23" r="9"  fill="#100800" />
    <circle cx="18" cy="23" r="6"  fill="#1e1008" />
    <circle cx="18" cy="23" r="2"  fill="#888"    />
    {/* Right reel hole */}
    <circle cx="62" cy="23" r="9"  fill="#100800" />
    <circle cx="62" cy="23" r="6"  fill="#1e1008" />
    <circle cx="62" cy="23" r="2"  fill="#888"    />
    {/* Tape window */}
    <rect x="28" y="12" width="24" height="18" rx="2" fill="#100800" />
    <rect x="31" y="20" width="18" height="2"  fill="#2e1a0c" />
    {/* Bottom section */}
    <rect x="6"  y="40" width="68" height="10" rx="1" fill="#100800" />
    {/* Notch */}
    <rect x="24" y="46" width="32" height="10" rx="2" fill="#0a0500" />
    {/* Highlight */}
    <rect x="6"  y="8"  width="68" height="1"  fill="rgba(255,200,100,0.3)" />
  </svg>
);

/* ── Pixel-art avatars ────────────────────────────────────────────────── */
const AvatarBryan: React.FC = () => (
  <svg
    width="80"
    height="80"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    className="image-pixelated"
  >
    <rect x="3"  y="1"  width="10" height="2"  fill="#5c3317" />
    <rect x="2"  y="2"  width="12" height="3"  fill="#7a4522" />
    <rect x="3"  y="4"  width="10" height="7"  fill="#c68642" />
    <rect x="5"  y="6"  width="2"  height="2"  fill="#1a0e05" />
    <rect x="9"  y="6"  width="2"  height="2"  fill="#1a0e05" />
    <rect x="6"  y="9"  width="4"  height="1"  fill="#8b5e3c" />
    <rect x="2"  y="5"  width="1"  height="3"  fill="#c68642" />
    <rect x="13" y="5"  width="1"  height="3"  fill="#c68642" />
    <rect x="3"  y="11" width="10" height="5"  fill="#1a8a4a" />
    <rect x="2"  y="12" width="12" height="4"  fill="#1a8a4a" />
  </svg>
);

const AvatarAmanda: React.FC = () => (
  <svg
    width="80"
    height="80"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    className="image-pixelated"
  >
    <rect x="2"  y="1"  width="12" height="4"  fill="#7a1fcf" />
    <rect x="1"  y="3"  width="2"  height="5"  fill="#7a1fcf" />
    <rect x="13" y="3"  width="2"  height="5"  fill="#7a1fcf" />
    <rect x="2"  y="11" width="2"  height="5"  fill="#7a1fcf" />
    <rect x="12" y="11" width="2"  height="5"  fill="#7a1fcf" />
    <rect x="3"  y="4"  width="10" height="7"  fill="#c68642" />
    <rect x="5"  y="6"  width="2"  height="2"  fill="#1a0e05" />
    <rect x="9"  y="6"  width="2"  height="2"  fill="#1a0e05" />
    <rect x="4"  y="8"  width="2"  height="1"  fill="#e08080" />
    <rect x="10" y="8"  width="2"  height="1"  fill="#e08080" />
    <rect x="6"  y="9"  width="4"  height="1"  fill="#cc3344" />
    <rect x="3"  y="11" width="10" height="5"  fill="#a030ee" />
    <rect x="2"  y="12" width="12" height="4"  fill="#a030ee" />
  </svg>
);

/* ── Floating background icon ─────────────────────────────────────────── */
interface FloatItemProps {
  emoji: string;
  className: string;
  size: string;
  opacity?: number;
  delay?: string;
}

const FloatItem: React.FC<FloatItemProps> = ({
  emoji,
  className,
  size,
  opacity = 0.55,
  delay = '0s',
}) => (
  <span
    className={`absolute select-none pointer-events-none drop-shadow-[0_0_5px_rgba(160,70,255,0.55)] ${className}`}
    style={{
      fontSize: size,
      opacity,
      animationDelay: delay,
    }}
  >
    {emoji}
  </span>
);

/* ── Login Page ───────────────────────────────────────────────────────── */
const LoginPage: React.FC = () => (
  <PageTransition>
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-10 bg-[#00040e]">
      {/* Nebula overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_38%,_#2e0b62_0%,_#0c0020_45%,_#00040e_100%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_16%,_rgba(90,0,130,0.45)_0%,_transparent_52%),_radial-gradient(ellipse_at_15%_80%,_rgba(0,40,110,0.30)_0%,_transparent_48%)]" />

      {/* ── Floating retro elements ────────────────────────────────────── */}
      {/* Left column */}
      <FloatItem emoji="🎮" className="top-[5%]   left-[3%]  float-a" size="2.6rem" />
      <FloatItem emoji="🎮" className="top-[14%]  left-[10%] float-b" size="1.8rem" delay="1s" />
      <FloatItem emoji="❤️" className="top-[8%]   left-[21%] float-c" size="1.5rem" delay="0.5s" />
      <FloatItem emoji="📼" className="top-[36%]  left-[2%]  float-b" size="2.1rem" delay="2s" />
      <FloatItem emoji="🎮" className="top-[54%]  left-[5%]  float-a" size="1.8rem" delay="1.5s" />
      <FloatItem emoji="🏆" className="top-[70%]  left-[2%]  float-c" size="2.5rem" delay="0.8s" />
      <FloatItem emoji="⭐" className="bottom-[10%] left-[14%] float-a" size="1.4rem" delay="3s" />

      {/* Right column */}
      <FloatItem emoji="🗡️" className="top-[3%]   right-[18%] float-a" size="2.1rem" delay="0.3s" />
      <FloatItem emoji="❤️" className="top-[6%]   right-[4%]  float-b" size="2.0rem" delay="1.2s" />
      <FloatItem emoji="🎮" className="top-[16%]  right-[7%]  float-c" size="2.3rem" delay="0.7s" />
      <FloatItem emoji="📼" className="top-[38%]  right-[2%]  float-a" size="2.1rem" delay="1.8s" />
      <FloatItem emoji="🏆" className="top-[59%]  right-[4%]  float-b" size="2.5rem" delay="0.4s" />
      <FloatItem emoji="🎮" className="top-[74%]  right-[8%]  float-c" size="1.9rem" delay="2.2s" />
      <FloatItem emoji="⭐" className="bottom-[8%]  right-[19%] float-b" size="1.2rem" delay="1.6s" />

      {/* ── Card ──────────────────────────────────────────────────────── */}
      <div className="card-neon-border relative z-10 w-full max-w-2xl mx-4 px-10 py-12 backdrop-blur-sm bg-black/40">

        {/* Logo — cassette left, text right */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <CassetteSVG />
          <div className="flex flex-col leading-none">
            <span className="font-pixel text-[0.65rem] tracking-[0.1em] text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]">
              KRYPTONITA
            </span>
            <div className="flex items-center gap-2 mt-2">
              <span className="font-pixel text-[1.4rem] tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 drop-shadow-[0_0_12px_rgba(234,179,8,0.5)]">
                MPEG
              </span>
              <span className="text-xl">⭐</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-pixel text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 tracking-tighter drop-shadow-[0_0_15px_rgba(234,179,8,0.3)] text-center mb-4">
          ACESSO AO NOSSO MUNDO
        </h1>

        {/* Subtitle */}
        <div className="text-center mb-8">
          <p className="font-pixel text-[10px] text-gray-400 tracking-widest uppercase opacity-80 mb-2">
            para apenas nós dois:
          </p>
          <p className="font-pixel text-[14px] text-pink-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.3)]">
            Amanda & Bryan
          </p>
        </div>

        {/* Avatars */}
        <div className="flex justify-around items-end mb-8">
          <div className="avatar-frame avatar-bryan float-b">
            <AvatarBryan />
          </div>
          <div className="avatar-frame avatar-amanda float-b [animation-delay:1.5s]">
            <AvatarAmanda />
          </div>
        </div>

        {/* Form */}
        <LoginForm />
      </div>

      {/* Floor glow */}
      <div className="absolute bottom-0 inset-x-0 h-40 pointer-events-none bg-gradient-to-t from-purple-900/10 to-transparent" />
    </div>
  </PageTransition>
);

export default LoginPage;
