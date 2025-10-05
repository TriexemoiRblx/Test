import React from 'react';
import ClickSpark from './ClickSpark';

export default function GradientBackground({ children }) {
  return (
    <ClickSpark
      sparkColor="#fff"
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className="min-h-screen w-full relative font-sans">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "radial-gradient(125% 125% at 50% 90%, #000000 40%, #0d1a36 100%)",
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </ClickSpark>
  );
}