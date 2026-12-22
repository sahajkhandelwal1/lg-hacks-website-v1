"use client";

import { interpolate, useTransform, type MotionValue } from "motion/react";

/**
 * Map scroll progress to a value, like useTransform(progress, input, output),
 * but always computed in JavaScript.
 *
 * Motion 15 hands range-based scroll transforms of opacity/transform to the
 * browser's native ViewTimeline. With "start start"/"end end" scroll offsets
 * that mapping comes out wrong (the hero rendered ~28% faded at the very top
 * of the page). A function transform can't be handed off, so it stays exact.
 */
export function useScrub(
  progress: MotionValue<number>,
  input: number[],
  output: number[],
) {
  return useTransform(progress, interpolate(input, output, { clamp: true }));
}
