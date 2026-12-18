import { useEffect, useRef, useState } from 'react';
import type { JSX } from 'react';

interface SectionTitleProps {
  text: string;
}

const SectionTitle = ({ text }: SectionTitleProps): JSX.Element => {
  const [displayedText, setDisplayedText] = useState<string>('');
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const node = headingRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayedText(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, 80);

    return () => clearInterval(interval);
  }, [hasStarted, text]);

  return (
    <h1
      ref={headingRef}
      className={`mb-[10px] inline-block border-r-[3px] pr-[4px] text-[clamp(28px,4vw,40px)] font-semibold text-white ${
        hasStarted ? 'animate-[blink-caret_0.8s_step-end_infinite]' : 'border-transparent'
      }`}
    >
      {displayedText}
    </h1>
  );
};

export default SectionTitle;