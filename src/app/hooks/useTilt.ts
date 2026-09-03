import { useCallback, useRef, useState, CSSProperties, MouseEvent } from 'react';

const RESET_STYLE: CSSProperties = {
  transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  transition: 'transform 0.4s ease',
};

export function useTilt(maxTilt = 12) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>(RESET_STYLE);

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const card = ref.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -maxTilt;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`,
        transition: 'transform 0.1s ease-out',
      });
    },
    [maxTilt],
  );

  const onMouseLeave = useCallback(() => {
    setStyle(RESET_STYLE);
  }, []);

  return { ref, style, onMouseMove, onMouseLeave };
}
