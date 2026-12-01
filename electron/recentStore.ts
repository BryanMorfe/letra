import { app } from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import type { RecentFileEntry } from '../shared/types';
import { isLetraArchivePath } from '../shared/types';

const MAX_RECENT_FILES = 15;

function getStorePath(customDir?: string): string {
  const base = customDir || app.getPath('userData');
  return path.join(base, 'recent-files.json');
}

export function loadRecentFiles(customDir?: string): RecentFileEntry[] {
  const storePath = getStorePath(customDir);
  if (!fs.existsSync(storePath)) return [];
  try {
    const raw = fs.readFileSync(storePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid: RecentFileEntry[] = [];
    for (const item of parsed) {
      if (
        item &&
        typeof item.filePath === 'string' &&
        fs.existsSync(item.filePath)
      ) {
        valid.push({
          filePath: item.filePath,
          title: typeof item.title === 'string' ? item.title : path.basename(item.filePath),
          lastOpenedAt: typeof item.lastOpenedAt === 'string' ? item.lastOpenedAt : new Date().toISOString(),
          isArchive: isLetraArchivePath(item.filePath),
        });
      }
    }
    return valid.slice(0, MAX_RECENT_FILES);
  } catch {
    return [];
  }
}

export function saveRecentFiles(entries: RecentFileEntry[], customDir?: string): void {
  const storePath = getStorePath(customDir);
  try {
    fs.mkdirSync(path.dirname(storePath), { recursive: true });
    fs.writeFileSync(storePath, JSON.stringify(entries.slice(0, MAX_RECENT_FILES), null, 2), 'utf8');
  } catch {
    // ignore disk errors
  }
}

export function recordRecentFile(filePath: string, customDir?: string): RecentFileEntry[] {
  if (!filePath) return loadRecentFiles(customDir);
  const resolved = path.resolve(filePath);
  const existing = loadRecentFiles(customDir).filter((item) => item.filePath !== resolved);
  const entry: RecentFileEntry = {
    filePath: resolved,
    title: path.basename(resolved),
    lastOpenedAt: new Date().toISOString(),
    isArchive: isLetraArchivePath(resolved),
  };
  const next = [entry, ...existing].slice(0, MAX_RECENT_FILES);
  saveRecentFiles(next, customDir);
  if (!customDir) {
    try {
      app.addRecentDocument(resolved);
    } catch {
      // ignore on platforms without native recent docs
    }
  }
  return next;
}

export function clearRecentFilesStore(customDir?: string): RecentFileEntry[] {
  saveRecentFiles([], customDir);
  if (!customDir) {
    try {
      app.clearRecentDocuments();
    } catch {
      // ignore
    }
  }
  return [];
}
