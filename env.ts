export const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const FINE=matchMedia('(hover:hover)').matches;
export const lite=(navigator.hardwareConcurrency||4)<=2||((navigator as any).deviceMemory||4)<=2;
