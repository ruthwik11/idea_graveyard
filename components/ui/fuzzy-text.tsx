'use client';

import { useRef, useEffect, useCallback, useState } from 'react';

interface FuzzyTextProps {
  children: string;
  fontSize?: number | string;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  baseIntensity?: number;
  hoverIntensity?: number;
  fuzzRange?: number;
  enableHover?: boolean;
  direction?: 'horizontal' | 'vertical' | 'both';
  className?: string;
}

export function FuzzyText({
  children,
  fontSize = 'clamp(2rem, 8vw, 6rem)',
  fontWeight = 900,
  fontFamily = '"Space Grotesk", sans-serif',
  color = '#fff',
  baseIntensity = 0.18,
  hoverIntensity = 0.5,
  fuzzRange = 30,
  enableHover = true,
  direction = 'horizontal',
  className = '',
}: FuzzyTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const intensityRef = useRef(baseIntensity);
  const frameRef = useRef<number>(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      frameRef.current = requestAnimationFrame(draw);
      return;
    }
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }

    const width = rect.width;
    const height = rect.height;
    ctx.clearRect(0, 0, width, height);

    const intensity = intensityRef.current;
    const range = fuzzRange * intensity;
    const count = Math.max(6, Math.floor(16 * (0.3 + intensity)));

    const fontSizePx = typeof fontSize === 'number' ? fontSize : 72;
    const fw = typeof fontWeight === 'number' ? fontWeight : 900;
    ctx.font = `${fw} ${fontSizePx}px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;

    for (let i = 0; i < count; i++) {
      const dx = direction === 'vertical' ? 0 : (Math.random() - 0.5) * 2 * range;
      const dy = direction === 'horizontal' ? 0 : (Math.random() - 0.5) * 2 * range;
      ctx.globalAlpha = 0.5 / count;
      ctx.fillText(children, width / 2 + dx, height / 2 + dy);
    }
    ctx.globalAlpha = 1;

    frameRef.current = requestAnimationFrame(draw);
  }, [children, fontSize, fontWeight, fontFamily, color, fuzzRange, direction]);

  useEffect(() => {
    intensityRef.current = isHovered && enableHover ? hoverIntensity : baseIntensity;
  }, [isHovered, enableHover, baseIntensity, hoverIntensity]);

  useEffect(() => {
    draw();
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [draw]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 140,
        cursor: enableHover ? 'pointer' : 'default',
      }}
      onMouseEnter={() => enableHover && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
        aria-hidden
      />
    </div>
  );
}
