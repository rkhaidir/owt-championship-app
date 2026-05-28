export function getRoundsFromResults(results) {
  const map = new Map();

  results.forEach((item) => {
    if (!map.has(item.round)) {
      map.set(item.round, {
        round: item.round,
        roundName: item.roundName || `Round ${item.round}`,
        circuit: item.circuit || "-",
        date: item.date || "",
      });
    }
  });

  return [...map.values()].sort((a, b) => Number(a.round) - Number(b.round));
}

export function matchesSearch(item, search) {
  const query = search.toLowerCase().trim();

  if (!query) {
    return true;
  }

  return [item.driver, item.team, item.circuit, item.roundName]
    .filter(Boolean)
    .some((value) => value.toLowerCase().includes(query));
}

export function groupBy(array, keyFn) {
  return array.reduce((acc, item) => {
    const key = keyFn(item);

    acc[key] = acc[key] || [];
    acc[key].push(item);

    return acc;
  }, {});
}

export function positionClass(position) {
  if (position === 1) return "pos-1";
  if (position === 2) return "pos-2";
  if (position === 3) return "pos-3";

  return "";
}

export function formatDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}
