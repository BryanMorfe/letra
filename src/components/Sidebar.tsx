import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  FilePlus,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  ListTree,
  Package,
  PanelLeftClose,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { FileTreeNode, RecentFileEntry, TocHeading } from '../../shared/types';

interface SidebarProps {
  activeTab: 'files' | 'outline';
  onChangeTab: (tab: 'files' | 'outline') => void;
  onCollapseSidebar: () => void;
  workspacePath: string | null;
  fileTree: FileTreeNode[];
  recentFiles: RecentFileEntry[];
  activeFilePath: string | null;
  headings: TocHeading[];
  onOpenFolder: () => void;
  onOpenFile: () => void;
  onOpenRecentFile: (filePath: string) => void;
  onRefreshFolder: () => void;
  onOpenFileFromTree: (filePath: string) => void;
  onCreateFile: (parentDir: string, name: string) => Promise<void>;
  onCreateFolder: (parentDir: string, name: string) => Promise<void>;
  onDeletePath: (targetPath: string) => Promise<void>;
  onSelectHeading: (headingId: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onChangeTab,
  onCollapseSidebar,
  workspacePath,
  fileTree,
  recentFiles,
  activeFilePath,
  headings,
  onOpenFolder,
  onOpenFile,
  onOpenRecentFile,
  onRefreshFolder,
  onOpenFileFromTree,
  onCreateFile,
  onCreateFolder,
  onDeletePath,
  onSelectHeading,
}) => {
  const [expandedDirs, setExpandedDirs] = useState<Record<string, boolean>>({});
  const [creatingKind, setCreatingKind] = useState<'file' | 'folder' | null>(null);
  const [newName, setNewName] = useState('');

  const toggleDir = (dirPath: string) => {
    setExpandedDirs((prev) => ({ ...prev, [dirPath]: !prev[dirPath] }));
  };

  const handleConfirmCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workspacePath || !newName.trim() || !creatingKind) return;
    if (creatingKind === 'file') {
      await onCreateFile(workspacePath, newName.trim());
    } else {
      await onCreateFolder(workspacePath, newName.trim());
    }
    setNewName('');
    setCreatingKind(null);
  };

  const folderDisplayName = workspacePath
    ? workspacePath.replace(/\\/g, '/').split('/').filter(Boolean).pop() || workspacePath
    : null;

  const renderNode = (node: FileTreeNode, depth: number) => {
    const isExpanded = Boolean(expandedDirs[node.path]);
    const isActive = activeFilePath === node.path;
    const isLetra = /\.letra$/i.test(node.name);
    const isEditableDoc = isLetra || /\.(md|markdown|mdx|txt)$/i.test(node.name);

    return (
      <div key={node.path}>
        <div
          onClick={() => {
            if (node.isDirectory) {
              toggleDir(node.path);
            } else if (isEditableDoc) {
              onOpenFileFromTree(node.path);
            }
          }}
          style={{ paddingLeft: `${10 + depth * 14}px` }}
          className={`group flex items-center justify-between pr-2 py-1 rounded-md text-xs transition-colors select-none ${
            node.isDirectory || isEditableDoc ? 'cursor-pointer' : 'opacity-50 cursor-default'
          } ${
            isActive
              ? 'bg-indigo-500/12 text-indigo-500 font-medium'
              : 'text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {node.isDirectory ? (
              <>
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-[var(--letra-muted)] shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--letra-muted)] shrink-0" />
                )}
                {isExpanded ? (
                  <FolderOpen className="w-3.5 h-3.5 text-amber-500/90 shrink-0" />
                ) : (
                  <Folder className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
                )}
              </>
            ) : (
              <>
                <span className="w-3.5 shrink-0" />
                {isLetra ? (
                  <Package className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-[var(--letra-muted)] shrink-0" />
                )}
              </>
            )}
            <span className="truncate">{node.name}</span>
          </div>

          <button
            type="button"
            title="Move to Trash"
            onClick={(e) => {
              e.stopPropagation();
              onDeletePath(node.path);
            }}
            className="opacity-0 group-hover:opacity-100 p-0.5 rounded text-[var(--letra-muted)] hover:text-rose-500 transition-opacity cursor-pointer shrink-0"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>

        {node.isDirectory && isExpanded && node.children && (
          <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    );
  };

  return (
    <aside className="flex flex-col h-full w-full bg-[var(--letra-chrome-bg)] border-r border-[var(--letra-border)] select-none overflow-hidden">
      {/* Sidebar Segmented Header + Collapse Button */}
      <div className="flex items-center gap-1 p-2 border-b border-[var(--letra-border)] shrink-0">
        <button
          type="button"
          onClick={() => onChangeTab('files')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'files'
              ? 'bg-[var(--letra-elevated)] text-[var(--letra-fg)] shadow-xs ring-1 ring-[var(--letra-border)]'
              : 'text-[var(--letra-muted)] hover:text-[var(--letra-fg)]'
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>Files</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeTab('outline')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'outline'
              ? 'bg-[var(--letra-elevated)] text-[var(--letra-fg)] shadow-xs ring-1 ring-[var(--letra-border)]'
              : 'text-[var(--letra-muted)] hover:text-[var(--letra-fg)]'
          }`}
        >
          <ListTree className="w-3.5 h-3.5" />
          <span>Outline</span>
        </button>
        <button
          type="button"
          title="Hide Sidebar (⌘/Ctrl + \)"
          aria-label="Hide Sidebar"
          onClick={onCollapseSidebar}
          className="p-1.5 rounded-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer shrink-0"
        >
          <PanelLeftClose className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content */}
      {activeTab === 'files' ? (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {workspacePath ? (
            <>
              <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--letra-border)]/70 shrink-0">
                <span
                  className="text-[11px] font-semibold uppercase tracking-wider text-[var(--letra-muted)] truncate"
                  title={workspacePath}
                >
                  {folderDisplayName}
                </span>
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    title="New Markdown or .letra File"
                    onClick={() => {
                      setCreatingKind('file');
                      setNewName('');
                    }}
                    className="p-1 rounded text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FilePlus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="New Folder"
                    onClick={() => {
                      setCreatingKind('folder');
                      setNewName('');
                    }}
                    className="p-1 rounded text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Refresh Folder"
                    onClick={onRefreshFolder}
                    className="p-1 rounded text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {creatingKind && (
                <form onSubmit={handleConfirmCreate} className="p-2 border-b border-[var(--letra-border)] shrink-0">
                  <input
                    autoFocus
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    onBlur={() => setCreatingKind(null)}
                    placeholder={creatingKind === 'file' ? 'notes.md or doc.letra' : 'folder-name'}
                    className="w-full px-2 py-1 text-xs rounded-md border border-indigo-500 bg-[var(--letra-input-bg)] text-[var(--letra-fg)] focus:outline-none"
                  />
                </form>
              )}

              <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
                {fileTree.length === 0 ? (
                  <div className="px-3 py-6 text-center text-xs text-[var(--letra-muted)]">
                    Empty folder
                  </div>
                ) : (
                  fileTree.map((node) => renderNode(node, 0))
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto p-3 space-y-5">
              <div className="flex flex-col items-center text-center gap-2.5 pt-4 pb-2">
                <div className="w-9 h-9 rounded-xl bg-[var(--letra-hover)] flex items-center justify-center text-[var(--letra-muted)]">
                  <FolderOpen className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[var(--letra-fg)]">No folder open</p>
                  <p className="text-[11px] text-[var(--letra-muted)] mt-0.5 leading-relaxed">
                    Browse a folder or open a file directly.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onOpenFolder}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-500 hover:bg-indigo-600 text-white transition-colors cursor-pointer"
                  >
                    Open Folder…
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFile}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--letra-border)] text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
                  >
                    Open File…
                  </button>
                </div>
              </div>

              {/* Recent Documents List in Sidebar */}
              <div className="pt-3 border-t border-[var(--letra-border)] space-y-1.5">
                <div className="flex items-center gap-1.5 px-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[var(--letra-muted)]">
                  <Clock className="w-3 h-3" />
                  <span>Open Recent</span>
                </div>
                {recentFiles.length === 0 ? (
                  <p className="px-1.5 py-2 text-[11px] text-[var(--letra-muted)]">
                    No recent files yet.
                  </p>
                ) : (
                  <div className="space-y-0.5">
                    {recentFiles.slice(0, 8).map((entry) => (
                      <button
                        key={entry.filePath}
                        type="button"
                        title={entry.filePath}
                        onClick={() => onOpenRecentFile(entry.filePath)}
                        className={`flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-xs text-left transition-colors cursor-pointer ${
                          activeFilePath === entry.filePath
                            ? 'bg-indigo-500/12 text-indigo-500 font-medium'
                            : 'text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
                        }`}
                      >
                        {entry.isArchive ? (
                          <Package className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        ) : (
                          <FileText className="w-3.5 h-3.5 text-[var(--letra-muted)] shrink-0" />
                        )}
                        <span className="truncate">{entry.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-2">
          {headings.length === 0 ? (
            <div className="px-3 py-8 text-center text-xs text-[var(--letra-muted)]">
              Add headings (<code className="font-mono"># Title</code>) to see your live document outline.
            </div>
          ) : (
            <nav aria-label="Document Outline" className="space-y-0.5">
              {headings.map((h, idx) => (
                <button
                  key={`${h.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectHeading(h.id)}
                  style={{ paddingLeft: `${8 + Math.max(0, h.level - 1) * 12}px` }}
                  className="block w-full text-left pr-2 py-1.5 rounded-md text-xs text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] truncate transition-colors cursor-pointer"
                >
                  <span className={h.level === 1 ? 'font-semibold text-[var(--letra-fg)]' : ''}>
                    {h.text}
                  </span>
                </button>
              ))}
            </nav>
          )}
        </div>
      )}
    </aside>
  );
};
