export type TestVideo = { id: string; channel: string; checked: string; manual: boolean };

export function videosFor(data: unknown, model: string, now = Date.now()): TestVideo[] {
  if (!data || typeof data !== "object" || !("version" in data) || data.version !== 1 ||
      !("models" in data) || !data.models || typeof data.models !== "object" ||
      !Object.hasOwn(data.models, model)) return [];
  const entries = (data.models as Record<string, unknown>)[model];
  if (!Array.isArray(entries)) return [];
  const out: TestVideo[] = [];
  for (const row of entries) {
    if (!row || typeof row.id !== "string" || !/^[a-zA-Z0-9_-]{11}$/.test(row.id) ||
        typeof row.channel !== "string" || !row.channel.trim() || row.channel.length > 100 ||
        typeof row.manual !== "boolean" || typeof row.checked !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(row.checked)) continue;
    const age = now - Date.parse(row.checked);
    if (!Number.isFinite(age) || age < -86400000 || age >= 30 * 86400000 ||
        out.some(v => v.id === row.id)) continue;
    out.push({id: row.id, channel: row.channel, manual: row.manual, checked: row.checked});
    if (out.length === 3) break;
  }
  return out;
}
