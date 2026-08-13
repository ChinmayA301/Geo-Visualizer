import { useEffect, useRef } from 'react';

export function useAnimationFrame(
  callback: (deltaMs: number) => void,
  isRunning: boolean
) {
  const callbackRef = useRef(callback);
  const frameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isRunning) return;

    const loop = (time: number) => {
      if (lastTimeRef.current !== 0) {
        const delta = time - lastTimeRef.current;
        callbackRef.current(delta);
      }
      lastTimeRef.current = time;
      frameRef.current = requestAnimationFrame(loop);
    };

    lastTimeRef.current = 0;
    frameRef.current = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameRef.current);
  }, [isRunning]);
}
