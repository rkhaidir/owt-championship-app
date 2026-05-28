export async function loadCsv(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Gagal memuat data dari Google Sheets: ${url}`);
  }

  const text = await response.text();

  return csvToObjects(text);
}

export function csvToObjects(csv) {
  const rows = parseCsv(csv.trim());

  if (!rows.length) {
    return [];
  }

  const headers = rows.shift().map((header) => header.trim());

  return rows
    .filter((row) => row.some((cell) => String(cell).trim() !== ""))
    .map((row) =>
      Object.fromEntries(
        headers.map((header, index) => [header, (row[index] || "").trim()]),
      ),
    );
}

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quote = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"' && quote && next === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quote = !quote;
    } else if (char === "," && !quote) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quote) {
      if (char === "\r" && next === "\n") {
        i += 1;
      }

      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  rows.push(row);

  return rows;
}
