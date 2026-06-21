import { useState, useEffect } from 'react';

export function useCountUp(target: number, duration: number = 1000, steps: number = 60) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const stepTime = duration / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [target, duration, steps]);

  return count;
}
