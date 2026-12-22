/** A detailed editorial review replaces only empty placeholder cards, never documented items. */
export function adviceDisplay(pros: number, cons: number, flaws: number, hasDetailedReview: boolean) {
  const visible = pros + cons + flaws > 0;
  return {
    visible,
    showPros: visible && (!hasDetailedReview || pros > 0),
    showCons: visible && (!hasDetailedReview || cons + flaws > 0),
  };
}
