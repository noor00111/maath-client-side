"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect } from "react";

type CountUpProps = {
  value: number;
  format: (value: number) => string;
};

export function CountUp({ value, format }: CountUpProps) {
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const text = useTransform(count, (latest) => format(Math.round(latest)));

  useEffect(() => {
    if (reduceMotion) {
      count.jump(value);
      return;
    }
    const controls = animate(count, value, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [count, value, reduceMotion]);

  return (
    <>
      <motion.span aria-hidden="true">{text}</motion.span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
