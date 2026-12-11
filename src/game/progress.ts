export const giftGoal = 5;
export type Progress = string[];

export function restore(raw: unknown, validIds: readonly string[]): Progress {
  if (!Array.isArray(raw)) return [];
  return [
    ...new Set(raw.filter((id): id is string => validIds.includes(id))),
  ].slice(0, giftGoal);
}

export function award(progress: Progress, id: string): Progress {
  if (progress.length >= giftGoal || progress.includes(id)) return progress;
  return [...progress, id];
}
