import { useRef, useState, useCallback } from 'react';

/**
 * ProductViewer — an interactive "inspect in 3D" showcase.
 *
 * Honest note on the technique: PowerTech supplied single studio photographs
 * per product, not a multi-angle 360° photo set or a real 3D model. A true
 * rotate-around-the-object experience needs one of those two inputs. What
 * this component builds instead is a convincing *pseudo-3D* interaction —
 * drag/pointer-driven parallax tilt, depth-layered shadow, specular sheen
 * that reacts to angle, and smooth inertia — so the product still feels
 * physically present and inspectable.
 *
 * It is deliberately structured so a real 3D pipeline can slot in later:
 * swap the <img> layer for a React Three Fiber <Canvas> with a GLTF model
 * (or an actual 360° frame sequence) and keep the same drag/pointer handlers.
 */
export default function ProductViewer({ image, name }) {
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const dragState = useRef(null);

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const onPointerDown = useCallback((e) => {
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      startRotation: { ...rotation },
    };
    containerRef.current?.setPointerCapture(e.pointerId);
  }, [rotation]);

  const onPointerMove = useCallback((e) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    setRotation({
      y: clamp(dragState.current.startRotation.y + dx * 0.35, -28, 28),
      x: clamp(dragState.current.startRotation.x - dy * 0.25, -14, 14),
    });
  }, []);

  const onPointerUp = useCallback((e) => {
    dragState.current = null;
    containerRef.current?.releasePointerCapture(e.pointerId);
  }, []);

  const reset = () => {
    setRotation({ x: 0, y: 0 });
    setZoom(1);
  };

  return (
    <div className="relative select-none">
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="relative aspect-square w-full max-w-xl mx-auto cursor-grab active:cursor-grabbing touch-none"
        style={{ perspective: '1400px' }}
      >
        {/* radial glow behind the unit */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[85%] h-[85%] rounded-full bg-power-red/10 blur-3xl" />
        </div>

        {/* rotating stage */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-out"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* contact shadow that shifts opposite to tilt */}
          <div
            className="absolute bottom-[6%] w-[70%] h-6 rounded-full bg-black/50 blur-xl"
            style={{ transform: `translateX(${rotation.y * -1.2}px) scaleX(${1 - Math.abs(rotation.y) / 120})` }}
          />
          <img
            src={image}
            alt={`${name} — Mitsubishi Heavy Industries inverter unit, interactive product view`}
            className="relative w-[78%] drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            draggable={false}
          />
          {/* specular sheen layer, reacts to rotation */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-overlay"
            style={{
              background: `linear-gradient(${105 + rotation.y}deg, transparent 30%, rgba(255,255,255,0.18) 48%, transparent 65%)`,
            }}
          />
        </div>
      </div>

      {/* controls */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <span className="hidden sm:inline text-xs uppercase tracking-wider text-ash-300/60 font-medium">
          Drag to inspect
        </span>
        <div className="h-4 w-px bg-carbon-600 hidden sm:block" />
        <button
          onClick={() => setZoom((z) => clamp(z - 0.15, 0.8, 1.6))}
          className="focus-ring h-9 w-9 rounded-full border border-carbon-600 text-ash-200 hover:border-power-red hover:text-power-red transition-colors"
          aria-label="Zoom out"
        >
          −
        </button>
        <button
          onClick={() => setZoom((z) => clamp(z + 0.15, 0.8, 1.6))}
          className="focus-ring h-9 w-9 rounded-full border border-carbon-600 text-ash-200 hover:border-power-red hover:text-power-red transition-colors"
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          onClick={reset}
          className="focus-ring text-xs uppercase tracking-wider text-ash-300/70 hover:text-power-red transition-colors ml-2"
        >
          Reset view
        </button>
      </div>
    </div>
  );
}
