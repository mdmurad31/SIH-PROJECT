// @/components/ScrollStack.tsx
'use client';
import React, { ReactNode, useLayoutEffect, useRef } from 'react';
import Lenis from 'lenis';
import './ScrollStack.css';

export interface ScrollStackItemProps {
  itemClassName?: string;
  children: ReactNode;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = '' }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

interface ScrollStackProps {
  className?: string;
  children: ReactNode;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

class ScrollAnimator {
  private cards: HTMLElement[];
  private cardOffsets: number[];
  private onStackComplete?: () => void;
  private stackCompleted = false;

  // Config
  private itemDistance: number;
  private itemScale: number;
  private itemStackDistance: number;
  private stackPosition: string;
  private scaleEndPosition: string;
  private baseScale: number;
  private rotationAmount: number;
  private blurAmount: number;
  private useWindowScroll: boolean;
  private scroller: HTMLElement | Document;
  private content: HTMLElement;

  constructor(
    container: HTMLElement,
    props: Omit<ScrollStackProps, 'children' | 'className'>
  ) {
    this.useWindowScroll = props.useWindowScroll ?? false;
    this.content = (
      this.useWindowScroll
        ? document.documentElement
        : container.querySelector('.scroll-stack-inner')!
    ) as HTMLElement;
    this.scroller = this.useWindowScroll ? document : container;

    this.cards = Array.from(
      this.content.querySelectorAll('.scroll-stack-card')
    ) as HTMLElement[];
    this.cardOffsets = [];

    this.itemDistance = props.itemDistance ?? 20;
    this.itemScale = props.itemScale ?? 0.03;
    this.itemStackDistance = props.itemStackDistance ?? 30;
    this.stackPosition = props.stackPosition ?? '20%';
    this.scaleEndPosition = props.scaleEndPosition ?? '10%';
    this.baseScale = props.baseScale ?? 0.85;
    this.rotationAmount = props.rotationAmount ?? 0;
    this.blurAmount = props.blurAmount ?? 0;
    this.onStackComplete = props.onStackComplete;

    this.initCards();
    this.update = this.update.bind(this);
  }

  private getElementOffset(element: HTMLElement): number {
    if (this.useWindowScroll) {
      const rect = element.getBoundingClientRect();
      return rect.top + window.scrollY;
    }
    return element.offsetTop;
  }

  private initCards() {
    this.cards.forEach((card, i) => {
      if (i < this.cards.length - 1) {
        card.style.marginBottom = `${this.itemDistance}px`;
      }
      card.style.willChange = 'transform, filter';
      card.style.transformOrigin = 'top center';
      // Cache initial offset top
      this.cardOffsets[i] = this.getElementOffset(card);
    });
  }

  private calculateProgress(scrollTop: number, start: number, end: number) {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  }

  private parsePercentage(value: string, containerHeight: number) {
    if (value.includes('%')) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return parseFloat(value);
  }

  public update(scrollTop: number) {
    const containerHeight = this.useWindowScroll
      ? window.innerHeight
      : (this.scroller as HTMLElement).clientHeight;
    
    const stackPositionPx = this.parsePercentage(this.stackPosition, containerHeight);
    const scaleEndPositionPx = this.parsePercentage(this.scaleEndPosition, containerHeight);

    const endElement = this.content.querySelector('.scroll-stack-end') as HTMLElement;
    const endElementTop = endElement ? this.getElementOffset(endElement) : 0;
    
    this.cards.forEach((card, i) => {
      const cardTop = this.cardOffsets[i]; // Use cached offset

      const pinStart = cardTop - stackPositionPx - this.itemStackDistance * i;
      const pinEnd = endElementTop - containerHeight / 2;

      let translateY = 0;
      if (scrollTop >= pinStart && scrollTop <= pinEnd) {
        translateY = scrollTop - cardTop + stackPositionPx + this.itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + this.itemStackDistance * i;
      }

      const triggerStart = cardTop - stackPositionPx - this.itemStackDistance * i;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const scaleProgress = this.calculateProgress(scrollTop, triggerStart, triggerEnd);
      const targetScale = this.baseScale + i * this.itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);

      const rotation = this.rotationAmount ? i * this.rotationAmount * scaleProgress : 0;

      card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotation}deg)`;
      
      if (this.blurAmount > 0) {
        let blur = 0;
        let topCardIndex = 0;
        for (let j = 0; j < this.cards.length; j++) {
            const jCardTop = this.cardOffsets[j];
            const jTriggerStart = jCardTop - stackPositionPx - this.itemStackDistance * j;
            if (scrollTop >= jTriggerStart) {
                topCardIndex = j;
            }
        }
        if (i < topCardIndex) {
            const depthInStack = topCardIndex - i;
            blur = Math.max(0, depthInStack * this.blurAmount);
        }
        card.style.filter = blur > 0 ? `blur(${blur}px)` : '';
      }

      if (i === this.cards.length - 1) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !this.stackCompleted) {
          this.stackCompleted = true;
          this.onStackComplete?.();
        } else if (!isInView && this.stackCompleted) {
          this.stackCompleted = false;
        }
      }
    });
  }
}

const ScrollStack: React.FC<ScrollStackProps> = (props) => {
  const { children, className, useWindowScroll = false, ...rest } = props;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const container = scrollerRef.current;
    if (!useWindowScroll && !container) return;

    const animator = new ScrollAnimator(useWindowScroll ? document.body : container!, { useWindowScroll, ...rest });

    const lenis = new Lenis({
      wrapper: useWindowScroll ? window : container!,
      content: useWindowScroll ? document.documentElement : container!.querySelector('.scroll-stack-inner')!,
      lerp: 0.1,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      animator.update(lenis.scroll);
      animationFrameRef.current = requestAnimationFrame(raf);
    };
    animationFrameRef.current = requestAnimationFrame(raf);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lenis.destroy();
    };
  }, [useWindowScroll, rest]);

  const scrollerClass = `scroll-stack-scroller ${className}`.trim();

  if (useWindowScroll) {
    return (
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    );
  }

  return (
    <div className={scrollerClass} ref={scrollerRef}>
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;
