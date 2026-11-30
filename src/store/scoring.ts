// BR-02 / Q-13: a pontuação nunca fica abaixo de 0.
export const applyPoints = (score: number, delta: number): number => Math.max(0, score + delta);
