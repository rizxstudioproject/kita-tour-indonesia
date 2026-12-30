"use client";

import { useEffect, type RefObject } from "react";

interface UseParallaxMotionOptions {
  containerRef: RefObject<HTMLElement | null>;
  targetRef: RefObject<HTMLElement | null>;
  mouseStrengthX?: number;
  mouseStrengthY?: number;
  scrollStrength?: number;
  baseScale?: number;
  disabled?: boolean;
}

/**
 * Smoothly drives combined mouse-move and scroll parallax via requestAnimationFrame
 * without triggering React re-renders.
 */
export function useParallaxMotion({
  containerRef,
  targetRef,
  mouseStrengthX = 22,
  mouseStrengthY = 16,
  scrollStrength = 40,
  baseScale = 1.07,
  disabled = false,
}: UseParallaxMotionOptions) {
  useEffect(() => {
    const targetEl = targetRef.current;
    if (!targetEl) return;

    if (disabled) {
      targetEl.style.transform = "";
      return;
    }

    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;

    const computeScrollOffset = () => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;
      // Normalized [-1, 1] as section passes through viewport center
      const centerDelta =
        (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, centerDelta));
      return -clamped * scrollStrength;
    };

    const tick = () => {
      const targetX = pointerX * mouseStrengthX;
      const targetY = pointerY * mouseStrengthY + computeScrollOffset();

      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      if (targetRef.current) {
        targetRef.current.style.transform = `translate3d(${currentX.toFixed(
          2
        )}px, ${currentY.toFixed(2)}px, 0) scale(${baseScale})`;
      }

      const stillMoving =
        Math.abs(targetX - currentX) > 0.08 ||
        Math.abs(targetY - currentY) > 0.08;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      pointerX = (event.clientX / vw - 0.5) * 2; // [-1, 1]
      pointerY = (event.clientY / vh - 0.5) * 2; // [-1, 1]
      scheduleTick();
    };

    const handleScroll = () => {
      scheduleTick();
    };

    // Initial position
    scheduleTick();

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (targetRef.current) {
        targetRef.current.style.transform = "";
      }
    };
  }, [
    containerRef,
    targetRef,
    mouseStrengthX,
    mouseStrengthY,
    scrollStrength,
    baseScale,
    disabled,
  ]);
}
