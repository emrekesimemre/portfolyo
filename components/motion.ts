export const ease = [0.22, 1, 0.36, 1] as const;
export const spring = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.9,
} as const;
export const reveal = {
  initial: { y: 12 },
  whileInView: { y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.46, ease },
} as const;
