import React, { useEffect, useRef } from 'react';
import './ButterflyCursor.css';

/*
 * A small watercolor butterfly that follows the pointer.
 *
 * - Fine pointers only: touch devices keep their normal behaviour.
 * - Disabled for prefers-reduced-motion (the native cursor stays).
 * - The butterfly's body sits on the real pointer position, so clicks,
 *   links and text selection still work exactly as before.
 */

const ButterflyCursor = () => {
  const ref = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) {
      return undefined;
    }

    const node = ref.current;
    if (!node) {
      return undefined;
    }

    const root = document.documentElement;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;
    let visible = false;
    let lastFrame = 0;
    let tiltCurrent = 0;

    const render = (now) => {
      if (!lastFrame) {
        lastFrame = now;
      }

      // Clamp so a background tab doesn't cause a jump on return.
      const delta = Math.min(now - lastFrame, 64) / 1000;
      lastFrame = now;

      // Time-based easing: identical response at 60 Hz, 120 Hz or 144 Hz.
      const follow = 1 - Math.exp(-34 * delta);
      const settle = 1 - Math.exp(-12 * delta);

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * follow;
      currentY += dy * follow;

      const tiltTarget = Math.max(-12, Math.min(12, dx * 0.3));
      tiltCurrent += (tiltTarget - tiltCurrent) * settle;

      node.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      node.style.setProperty('--butterfly-tilt', `${tiltCurrent.toFixed(2)}deg`);

      frame = window.requestAnimationFrame(render);
    };

    const show = () => {
      if (visible) {
        return;
      }

      currentX = targetX;
      currentY = targetY;
      tiltCurrent = 0;
      node.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      node.style.setProperty('--butterfly-tilt', '0deg');
      node.classList.add('is-visible');
      root.classList.add('has-butterfly-cursor');
      visible = true;
    };

    const hide = () => {
      if (!visible) {
        return;
      }

      node.classList.remove('is-visible');
      node.classList.remove('is-pressed');
      root.classList.remove('has-butterfly-cursor');
      visible = false;
    };

    const onPointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      show();
    };

    const onPointerDown = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      show();
      node.classList.add('is-pressed');
    };

    const onPointerUp = () => {
      node.classList.remove('is-pressed');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
      root.classList.remove('has-butterfly-cursor');
    };
  }, []);

  return (
    <div className="butterfly-cursor" ref={ref} aria-hidden="true">
      <div className="butterfly-cursor__inner">
        <svg
          className="butterfly-cursor__svg"
          viewBox="-32 -32 64 64"
          width="36"
          height="36"
          focusable="false"
        >
          <defs>
            <linearGradient id="butterfly-wing-upper" x1="0" y1="1" x2="0.7" y2="0">
              <stop offset="0" stopColor="#c3b1d6" stopOpacity="0.95" />
              <stop offset="0.6" stopColor="#dcc8dc" stopOpacity="0.92" />
              <stop offset="1" stopColor="#efdcd9" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="butterfly-wing-lower" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0" stopColor="#e9cfcb" stopOpacity="0.92" />
              <stop offset="0.65" stopColor="#dfd7c4" stopOpacity="0.9" />
              <stop offset="1" stopColor="#cdd8c6" stopOpacity="0.88" />
            </linearGradient>
            <radialGradient id="butterfly-wing-glow">
              <stop offset="0" stopColor="#f6edda" stopOpacity="0.85" />
              <stop offset="1" stopColor="#f6edda" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g className="butterfly-halo">
            <ellipse cx="0" cy="0" rx="24" ry="20" fill="url(#butterfly-wing-glow)" />
          </g>

          <g transform="scale(-1 1)">
            <g className="butterfly-wing butterfly-wing--left">
              <g className="butterfly-wing-press">
                <path
                  className="butterfly-wing__upper"
                  d="M2 -4 C 9 -20 22 -21 25 -11 C 27 -4 19 2 3 2 Z"
                />
                <path
                  className="butterfly-wing__lower"
                  d="M2 2 C 10 3 18 7 17 14 C 16 21 7 17 2 9 Z"
                />
                <circle className="butterfly-wing__spot" cx="16" cy="-12" r="2.1" />
                <circle className="butterfly-wing__spot" cx="20" cy="-1.5" r="1.3" />
              </g>
            </g>
          </g>

          <g className="butterfly-wing butterfly-wing--right">
            <g className="butterfly-wing-press">
              <path
                className="butterfly-wing__upper"
                d="M2 -4 C 9 -20 22 -21 25 -11 C 27 -4 19 2 3 2 Z"
              />
              <path
                className="butterfly-wing__lower"
                d="M2 2 C 10 3 18 7 17 14 C 16 21 7 17 2 9 Z"
              />
              <circle className="butterfly-wing__spot" cx="16" cy="-12" r="2.1" />
              <circle className="butterfly-wing__spot" cx="20" cy="-1.5" r="1.3" />
            </g>
          </g>

          <g className="butterfly-body">
            <path className="butterfly-antenna" d="M-1.2 -9 C -4 -14 -7 -16.5 -9.5 -19" />
            <path className="butterfly-antenna" d="M1.2 -9 C 4 -14 7 -16.5 9.5 -19" />
            <circle className="butterfly-head" cx="0" cy="-8.6" r="2.1" />
            <ellipse className="butterfly-thorax" cx="0" cy="-4" rx="1.7" ry="4.4" />
            <ellipse className="butterfly-abdomen" cx="0" cy="4.4" rx="1.3" ry="5.2" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default ButterflyCursor;
