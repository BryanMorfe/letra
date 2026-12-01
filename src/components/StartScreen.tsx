import React from 'react';
import {
  Clock,
  FilePlus2,
  FileText,
  FolderOpen,
  Package,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { RecentFileEntry } from '../../shared/types';

interface StartScreenProps {
  recentFiles: RecentFileEntry[];
  onNewDocument: () => void;
  onOpenFile: () => void;
  onOpenFolder: () => void;
  onOpenWelcomeGuide: () => void;
  onOpenRecentFile: (filePath: string) => void;
  onClearRecentFiles: () => void;
}

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return 'Just now';
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(isoDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function formatParentDir(filePath: string): string {
  const normalized = filePath.replace(/\\/g, '/');
  const idx = normalized.lastIndexOf('/');
  if (idx <= 0) return '';
  const dir = normalized.slice(0, idx);
  return dir.replace(/^\/Users\/[^/]+/, '~').replace(/^\/home\/[^/]+/, '~');
}

export const StartScreen: React.FC<StartScreenProps> = ({
  recentFiles,
  onNewDocument,
  onOpenFile,
  onOpenFolder,
  onOpenWelcomeGuide,
  onOpenRecentFile,
  onClearRecentFiles,
}) => {
  return (
    <div className="flex-1 h-full overflow-y-auto bg-[var(--letra-preview-bg)] text-[var(--letra-fg)]">
      <div className="mx-auto max-w-[740px] px-8 py-14 space-y-10">
        {/* Hero */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-500 text-[11px] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Letra Studio</span>
          </div>
          <h1
            className="text-3xl font-semibold tracking-tight text-[var(--letra-fg)]"
            style={{ fontFamily: "'Iowan Old Style', 'Charter', Georgia, serif" }}
          >
            Start writing
          </h1>
          <p className="text-sm text-[var(--letra-muted)]">
            Create a new Markdown or <code className="font-mono text-xs px-1 py-0.5 rounded bg-[var(--letra-code-bg)]">.letra</code> document, or pick up where you left off.
          </p>
        </div>

        {/* Primary Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={onNewDocument}
            className="group flex flex-col items-start gap-2 p-4 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] hover:border-indigo-500/60 hover:bg-indigo-500/5 transition-all text-left cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-indigo-500/12 text-indigo-500">
              <FilePlus2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--letra-fg)]">New Document</div>
              <div className="text-[11px] text-[var(--letra-muted)] mt-0.5">
                Start fresh (.md or .letra)
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFile}
            className="group flex flex-col items-start gap-2 p-4 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] hover:border-indigo-500/60 hover:bg-indigo-500/5 transition-all text-left cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-sky-500/12 text-sky-500">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--letra-fg)]">Open File…</div>
              <div className="text-[11px] text-[var(--letra-muted)] mt-0.5">
                Open .md or .letra file
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFolder}
            className="group flex flex-col items-start gap-2 p-4 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] hover:border-indigo-500/60 hover:bg-indigo-500/5 transition-all text-left cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-amber-500/12 text-amber-500">
              <FolderOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--letra-fg)]">Open Folder…</div>
              <div className="text-[11px] text-[var(--letra-muted)] mt-0.5">
                Browse a workspace tree
              </div>
            </div>
          </button>
        </div>

        {/* Open Recent Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[var(--letra-muted)]" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--letra-muted)]">
                Open Recent
              </h2>
            </div>

            {recentFiles.length > 0 && (
              <button
                type="button"
                onClick={onClearRecentFiles}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-[var(--letra-muted)] hover:text-rose-500 hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear Recent</span>
              </button>
            )}
          </div>

          {recentFiles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--letra-border)] bg-[var(--letra-surface)]/60 p-7 text-center space-y-3">
              <p className="text-xs text-[var(--letra-muted)]">
                Documents you open or save will appear here for quick access.
              </p>
              <button
                type="button"
                onClick={onOpenWelcomeGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500 hover:bg-indigo-600 text-white transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open Welcome Showcase</span>
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] divide-y divide-[var(--letra-border)] overflow-hidden">
              {recentFiles.map((entry) => (
                <button
                  key={entry.filePath}
                  type="button"
                  onClick={() => onOpenRecentFile(entry.filePath)}
                  className="flex items-center justify-between gap-4 w-full px-4 py-3 text-left hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {entry.isArchive ? (
                      <Package className="w-4 h-4 text-indigo-500 shrink-0" />
                    ) : (
                      <FileText className="w-4 h-4 text-[var(--letra-muted)] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-[var(--letra-fg)] truncate">
                          {entry.title}
                        </span>
                        {entry.isArchive && (
                          <span className="px-1.5 py-0.5 rounded bg-indigo-500/12 text-indigo-500 text-[10px] font-medium shrink-0">
                            .letra
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--letra-muted)] truncate mt-0.5">
                        {formatParentDir(entry.filePath) || entry.filePath}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-[var(--letra-muted)] shrink-0">
                    {formatRelativeTime(entry.lastOpenedAt)}
                  </span>
                </button>
              ))}
            </div>
          )}

          {recentFiles.length > 0 && (
            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={onOpenWelcomeGuide}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--letra-muted)] hover:text-indigo-500 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open Welcome Showcase</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
