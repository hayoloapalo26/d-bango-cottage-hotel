const malangCalendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta", dateStyle: "short" });

export function malangDateKey(date = new Date()) {
  return malangCalendar.format(date);
}

export function parseMalangDate(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00+07:00`);
  return Number.isFinite(date.valueOf()) && malangDateKey(date) === value ? date : null;
}
