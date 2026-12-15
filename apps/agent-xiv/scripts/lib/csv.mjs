/**
 * Parses a game sheet exported as CSV into one object per row, keyed by column name.
 * Quoted fields may contain commas, line breaks and doubled quotes.
 *
 * @param {string} source
 * @returns {Record<string, string>[]}
 */
export function parseCsv(source) {
  const records = [];
  let record = [];
  let field = "";
  let quoted = false;

  const endRecord = () => {
    record.push(field);
    if (record.some((value) => value.length > 0)) records.push(record);
    record = [];
    field = "";
  };

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (quoted) {
      if (character !== '"') field += character;
      else if (source[index + 1] === '"') {
        field += '"';
        index += 1;
      } else quoted = false;
    } else if (character === '"') quoted = true;
    else if (character === ",") {
      record.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      endRecord();
    } else field += character;
  }
  endRecord();

  const [headers = [], ...rows] = records;
  return rows.map((values) =>
    Object.fromEntries(headers.map((header, index) => [header.trim(), values[index] ?? ""])),
  );
}
