import React from 'react';

const Footer: React.FC = () => (
  <footer className="relative w-full mt-16">
    {/* Top separator */}
    <div className="nav-fade-line w-full mb-10" />

    <div className="max-w-7xl mx-auto px-6">
      <p
        className="font-pixel text-center pb-6"
        style={{ fontSize: '0.5rem', color: '#444466' }}
      >
        • Kryptonita MPEG é uma site construída para um casal que ama jogos e leitura.
      </p>
    </div>
  </footer>
);

export default Footer;
