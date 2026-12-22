"use client";;
import { motion, useAnimation } from "motion/react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";

import { cn } from "@/lib/utils";

const LINE_VARIANTS = {
  normal: { pathLength: 1, opacity: 1 },
  animate: (delay) => ({
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: { duration: 0.35, delay },
  }),
};

const LayoutListIcon = forwardRef(({ onMouseEnter, onMouseLeave, className, size = 28, ...props }, ref) => {
  const controls = useAnimation();
  const isControlledRef = useRef(false);

  useImperativeHandle(ref, () => {
    isControlledRef.current = true;

    return {
      startAnimation: () => controls.start("animate"),
      stopAnimation: () => controls.start("normal"),
    };
  });

  const handleMouseEnter = useCallback(
    (e) => {
      if (isControlledRef.current) {
        onMouseEnter?.(e);
      } else {
        controls.start("animate");
      }
    },
    [controls, onMouseEnter]
  );

  const handleMouseLeave = useCallback(
    (e) => {
      if (isControlledRef.current) {
        onMouseLeave?.(e);
      } else {
        controls.start("normal");
      }
    },
    [controls, onMouseLeave]
  );

  return (
    <div
      className={cn(className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect height="7" rx="1" width="7" x="3" y="3" />
        <rect height="7" rx="1" width="7" x="3" y="14" />
        <motion.path animate={controls} custom={0} d="M14 4h7" variants={LINE_VARIANTS} />
        <motion.path animate={controls} custom={0.06} d="M14 9h7" variants={LINE_VARIANTS} />
        <motion.path animate={controls} custom={0.12} d="M14 15h7" variants={LINE_VARIANTS} />
        <motion.path animate={controls} custom={0.18} d="M14 20h7" variants={LINE_VARIANTS} />
      </svg>
    </div>
  );
});

LayoutListIcon.displayName = "LayoutListIcon";

export { LayoutListIcon };
