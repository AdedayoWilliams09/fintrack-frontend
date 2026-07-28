// FILE: frontend/src/components/home/CountUp.jsx


import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

/**
 *  CountUp Component
 * 
 *  Child Explanation:
 * "This makes numbers count up like a scoreboard. It starts at 0 and goes up to the final number."
 * 
 *  Technical Explanation:
 * "An animated counter that counts from 0 to a target number with easing."
 */
const CountUp = ({ end, duration = 2, start = 0 }) => {
  const [count, setCount] = useState(start);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const started = useRef(false);

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      
      let startTime = null;
      const startValue = start;
      const endValue = end;
      const durationMs = duration * 1000;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / durationMs, 1);
        
        // Ease out cubic
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (endValue - startValue) * easedProgress;
        
        setCount(Math.floor(currentValue));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(endValue);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, end, duration, start]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

export default CountUp;