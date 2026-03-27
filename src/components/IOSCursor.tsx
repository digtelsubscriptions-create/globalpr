// IOSCursor.tsx
import { useState, useEffect, useRef } from 'react';

interface Position {
  x: number;
  y: number;
}

interface ElementBounds {
  width: number;
  height: number;
  x: number;
  y: number;
}

export default function IOSCursor() {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [elementBounds, setElementBounds] = useState<ElementBounds | null>(null);
  const hoveredElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check if hovering over an interactive element
      const interactiveElement = target.closest('button, a, input, textarea, [role="button"]') as HTMLElement ||
        (target.onclick || target.classList.contains('clickable') ? target : null);

      if (interactiveElement) {
        setIsHovering(true);
        hoveredElementRef.current = interactiveElement;

        const rect = interactiveElement.getBoundingClientRect();
        setElementBounds({
          width: rect.width,
          height: rect.height,
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      } else {
        setIsHovering(false);
        hoveredElementRef.current = null;
        setElementBounds(null);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (hoveredElementRef.current === target || hoveredElementRef.current?.contains(target)) {
        setIsHovering(false);
        hoveredElementRef.current = null;
        setElementBounds(null);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        transform: isHovering && elementBounds
          ? `translate(${elementBounds.x}px, ${elementBounds.y}px)`
          : `translate(${position.x}px, ${position.y}px)`,
        transition: isHovering ? 'transform 0.3s ease-out' : 'transform 0.1s ease-out',
      }}
    >
      <div
        style={{
          transform: `translate(-50%, -50%) scale(${isPressed ? 0.9 : 1})`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        {/* The cursor circle that expands to wrap elements */}
        <div
          className="rounded-full transition-all duration-300 ease-out"
          style={{
            width: isHovering && elementBounds ? `${elementBounds.width + 20}px` : '12px',
            height: isHovering && elementBounds ? `${elementBounds.height + 20}px` : '12px',
            backgroundColor: isHovering ? 'rgba(19, 117, 112, 0.2)' : '#137570',
          }}
        />
      </div>
    </div>
  );
}