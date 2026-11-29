import { describe, expect, it } from 'vitest';
import { parsePriorityIndex } from './priorityIndex';
import { parseWikiTexts } from './wikiParser';

describe('parsePriorityIndex', () => {
  it('sorts index entries by explicit rank', () => {
    expect(parsePriorityIndex('# Executable plans\n| Order | Plan | Outcome |\n|---|---|---|\n| 2 | [B](b/index.md) | B |\n| 1 | [A](./a.md) | A |\n')).toEqual(['a.md', 'b/index.md']);
  });

  it('carries the root index order through wiki ingestion', async () => {
    const parsed = await parseWikiTexts([
      { path: 'index.md', text: '| Order | Plan |\n|---|---|\n| 1 | [First](first.md) |' },
      { path: 'first.md', text: '---\ntype: Plan\ntitle: First\n---\n# Goal\nFirst' },
    ], 'repo');
    expect(parsed.priorityOrder).toEqual(['first.md']);
    expect(parsed.plans.map(plan => plan.fileName)).toEqual(['first.md']);
  });
});
