import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('electron', () => ({
  app: {
    getPath: () => os.tmpdir(),
    addRecentDocument: vi.fn(),
    clearRecentDocuments: vi.fn(),
  },
}));

import { clearRecentFilesStore, loadRecentFiles, recordRecentFile } from './recentStore';

const tempDirs: string[] = [];

function makeTempDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'letra-recent-test-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    fs.rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe('recentStore', () => {
  it('records, deduplicates, filters missing files, and clears recent documents', () => {
    const storeDir = makeTempDir();
    const docsDir = makeTempDir();
    const mdFile = path.join(docsDir, 'notes.md');
    const letraFile = path.join(docsDir, 'deck.letra');
    fs.writeFileSync(mdFile, '# Notes\n');
    fs.writeFileSync(letraFile, 'ZIP');

    recordRecentFile(mdFile, storeDir);
    recordRecentFile(letraFile, storeDir);
    let recents = loadRecentFiles(storeDir);
    expect(recents.map((r) => r.title)).toEqual(['deck.letra', 'notes.md']);
    expect(recents[0].isArchive).toBe(true);
    expect(recents[1].isArchive).toBe(false);

    // Re-opening moves notes.md back to top without duplicating
    recordRecentFile(mdFile, storeDir);
    recents = loadRecentFiles(storeDir);
    expect(recents.map((r) => r.title)).toEqual(['notes.md', 'deck.letra']);

    // Deleted files are omitted automatically
    fs.unlinkSync(letraFile);
    recents = loadRecentFiles(storeDir);
    expect(recents.map((r) => r.title)).toEqual(['notes.md']);

    // Clearing empties store
    clearRecentFilesStore(storeDir);
    expect(loadRecentFiles(storeDir)).toEqual([]);
  });
});
