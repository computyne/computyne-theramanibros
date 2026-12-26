// Monetary inputs and totals are integer cents. Round only for display.
export function readNumber(raw, count = false) {
  const text = raw.trim();
  const pattern = count
    ? /^(?:\d+|\d{1,3}(?:,\d{3})+)$/
    : /^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?|\.\d{1,2})$/;
  if (!pattern.test(text)) return null;
  const value = Number(text.replaceAll(",", ""));
  if (value > 999999999) return null;
  return count ? value : Math.round(value * 100);
}

export function budgetResults(inHouse, outsourced, retained, transition) {
  if ([inHouse, outsourced, retained, transition].includes(null) || retained > inHouse) return null;
  const avoidable = inHouse - retained;
  const recurring = avoidable - outsourced;
  const net = recurring - transition;
  return {
    avoidable, recurring, net,
    reduction: inHouse ? net / inHouse : null,
    monthly: recurring / 12,
    payback: recurring > 0 ? transition * 12 / recurring : null,
  };
}

export function freightResults(findings) {
  let errors = 0, terms = 0;
  const amounts = findings.map(({count, average, type}) => {
    const occurrences = readNumber(count, true);
    const value = readNumber(average);
    if (occurrences === null || value === null) return null;
    const impact = occurrences * value;
    if (!Number.isSafeInteger(impact)) return null;
    if (type === "Billing error") errors += impact;
    else terms += impact;
    return impact;
  });
  const total = errors + terms;
  return {
    amounts,
    totals: amounts.includes(null) || !Number.isSafeInteger(total) ? null : {errors, terms, total},
  };
}
