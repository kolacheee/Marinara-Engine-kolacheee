/** Whether a fight stands outside on a ship's hull: under the stars, in suits, with no room round it. */
export const outInSpace = (
  environment: string | undefined,
  weather: { exposure?: string } | null | undefined,
): boolean => environment === "spaceship" && weather?.exposure === "exposed";
