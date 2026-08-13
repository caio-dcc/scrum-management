'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';

interface GSAPRouteTransitionProps {
  children: React.ReactNode;
}

export default function GSAPRouteTransition({ children }: GSAPRouteTransitionProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayChildren, setDisplayChildren] = useState(children);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!containerRef.current) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      // Initial Page Entrance Fade-In
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 10, filter: 'blur(3px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.35, ease: 'power2.out' }
      );
      return;
    }

    // Sequence: 1. Fade-Out current page -> 2. Switch Content -> 3. Fade-In new page
    const tl = gsap.timeline();

    tl.to(containerRef.current, {
      opacity: 0,
      y: -8,
      filter: 'blur(4px)',
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        setDisplayChildren(children);
      },
    }).to(containerRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.3,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, [pathname, children]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        minHeight: '100%',
        willChange: 'opacity, transform, filter',
      }}
    >
      {displayChildren}
    </div>
  );
}
