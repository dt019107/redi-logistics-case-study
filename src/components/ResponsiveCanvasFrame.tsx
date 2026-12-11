import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ResponsiveCanvasFrameProps {
  nativeWidth: number;
  nativeHeight: number;
  children: ReactNode;
  className?: string;
  align?: 'left' | 'center';
}

export default function ResponsiveCanvasFrame({
  nativeWidth,
  nativeHeight,
  children,
  className = '',
  align = 'center',
}: ResponsiveCanvasFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const update = () => {
      const available = el.clientWidth;
      if (available > 0) {
        setScale(Math.min(1, available / nativeWidth));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [nativeWidth]);

  const scaledWidth = nativeWidth * scale;
  const scaledHeight = nativeHeight * scale;

  return (
    <div
      ref={outerRef}
      className={`w-full flex ${align === 'center' ? 'justify-center' : 'justify-start'} ${className}`}
    >
      <div
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
        className="relative shrink-0 overflow-visible"
      >
        <div
          style={{
            width: `${nativeWidth}px`,
            height: `${nativeHeight}px`,
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: 'top left',
          }}
          className="relative"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
