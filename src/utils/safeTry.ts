export const safeTry = <T>(
  fn: () => T,
  fallback: T
): T => {
  try {
    return fn();
  } catch (error) {
    console.error('Error in safeTry:', error);
    return fallback;
  }
};
