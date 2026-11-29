/** Ranked plan links in the root portfolio index's Order | Plan table. */
export function parsePriorityIndex(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/);
  const entries: Array<{ rank: number; path: string }> = [];
  let inTable = false;
  for (const line of lines) {
    const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
    if (/^\|\s*Order\s*\|\s*Plan\s*\|/i.test(line)) { inTable = true; continue; }
    if (!inTable) continue;
    if (!line.trim().startsWith('|')) { inTable = false; continue; }
    const rank = Number(cells[0]);
    const link = /\[[^\]]+\]\(([^)]+\.md)(?:#[^)]*)?\)/.exec(cells[1] ?? '');
    if (Number.isSafeInteger(rank) && rank > 0 && link?.[1]) {
      entries.push({ rank, path: link[1].replace(/^\.\//, '') });
    }
  }
  return entries.sort((a, b) => a.rank - b.rank).map(entry => entry.path);
}
