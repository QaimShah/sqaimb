"use client";

import React, { useState, useEffect } from 'react';
import styles from './floating-bubbles.module.css';

const BUBBLE_COUNT = 20;

interface Bubble {
  id: number;
  style: React.CSSProperties;
}

export default function FloatingBubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const generatedBubbles = Array.from({ length: BUBBLE_COUNT }).map((_, i) => {
      const size = Math.random() * 20 + 5; // 5px to 25px
      const duration = Math.random() * 20 + 15; // 15s to 35s
      const delay = Math.random() * 10; // 0s to 10s
      const left = Math.random() * 100;

      return {
        id: i,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}vw`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        },
      };
    });
    setBubbles(generatedBubbles);
  }, []);

  return (
    <div className={styles.bubbleContainer}>
      {bubbles.map((bubble) => (
        <div key={bubble.id} className={styles.bubble} style={bubble.style} />
      ))}
    </div>
  );
}
