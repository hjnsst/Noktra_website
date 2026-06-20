import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  triggerPosition?: string;
  childSelector?: string;
  scale?: number;
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 40,
      x = 0,
      duration = 0.8,
      delay = 0,
      stagger = 0,
      ease = 'power3.out',
      triggerPosition = 'top 85%',
      scale,
    } = options;

    const targets = options.childSelector
      ? ref.current.querySelectorAll(options.childSelector)
      : ref.current;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      y: y,
      x: x,
    };

    if (scale !== undefined) {
      fromVars.scale = scale;
    }

    const toVars: gsap.TweenVars = {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      delay,
      stagger: stagger || 0,
      ease,
      scrollTrigger: {
        trigger: ref.current,
        start: triggerPosition,
        toggleActions: 'play none none none',
      },
    };

    if (scale !== undefined) {
      toVars.scale = 1;
    }

    const tween = gsap.fromTo(targets, fromVars, toVars);

    return () => {
      tween.kill();
    };
  }, []);

  return ref;
}
