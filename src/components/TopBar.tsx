import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Code2,
  Columns2,
  Download,
  Eye,
  FileCode2,
  FileDown,
  FilePlus2,
  FileText,
  FolderOpen,
  ImagePlus,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Package,
  PanelLeft,
  Save,
  SlidersHorizontal,
  Sun,
  Trash2,
} from 'lucide-react';
import type {
  CanvasMode,
  PageSettings,
  RecentFileEntry,
  ThemeMode,
  ViewMode,
} from '../../shared/types';
import { PreviewSettingsPopover } from './PreviewSettingsPopover';

interface TopBarProps {
  isMac: boolean;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  sidebarVisible: boolean;
  onToggleSidebar: () => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  canvasMode: CanvasMode;
  onChangeCanvasMode: (mode: CanvasMode) => void;
  pageSettings: PageSettings;
  onChangePageSettings: (next: PageSettings) => void;
  previewSettingsOpen: boolean;
  onSetPreviewSettingsOpen: (open: boolean) => void;
  forceWhitePaper: boolean;
  onToggleForceWhitePaper: (val: boolean) => void;
  isDarkTheme: boolean;
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
  isDirty: boolean;
  recentFiles: RecentFileEntry[];
  onNewFile: () => void;
  onOpenFile: () => void;
  onOpenFolder: () => void;
  onOpenRecentFile: (filePath: string) => void;
  onClearRecentFiles: () => void;
  onSaveFile: () => void;
  onSaveAsMarkdown: () => void;
  onSaveAsLetra: () => void;
  onImportAsset: () => void;
  onExportPdf: () => void;
  onExportHtml: () => void;
  exporting: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  isMac,
  focusMode,
  onToggleFocusMode,
  sidebarVisible,
  onToggleSidebar,
  viewMode,
  onChangeViewMode,
  canvasMode,
  onChangeCanvasMode,
  pageSettings,
  onChangePageSettings,
  previewSettingsOpen,
  onSetPreviewSettingsOpen,
  forceWhitePaper,
  onToggleForceWhitePaper,
  isDarkTheme,
  themeMode,
  onChangeThemeMode,
  isDirty,
  recentFiles,
  onNewFile,
  onOpenFile,
  onOpenFolder,
  onOpenRecentFile,
  onClearRecentFiles,
  onSaveFile,
  onSaveAsMarkdown,
  onSaveAsLetra,
  onImportAsset,
  onExportPdf,
  onExportHtml,
  exporting,
}) => {
  const [openMenuOpen, setOpenMenuOpen] = useState(false);
  const [saveMenuOpen, setSaveMenuOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const openRef = useRef<HTMLDivElement>(null);
  const saveRef = useRef<HTMLDivElement>(null);
  const previewSettingsRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (openRef.current && !openRef.current.contains(e.target as Node)) {
        setOpenMenuOpen(false);
      }
      if (saveRef.current && !saveRef.current.contains(e.target as Node)) {
        setSaveMenuOpen(false);
      }
      if (previewSettingsRef.current && !previewSettingsRef.current.contains(e.target as Node)) {
        onSetPreviewSettingsOpen(false);
      }
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuOpen(false);
        setSaveMenuOpen(false);
        onSetPreviewSettingsOpen(false);
        setExportMenuOpen(false);
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [onSetPreviewSettingsOpen]);

  const ThemeIcon = themeMode === 'dark' ? Moon : themeMode === 'light' ? Sun : Monitor;

  return (
    <header
      className={`letra-titlebar grid grid-cols-[1fr_auto_1fr] items-center ${
        focusMode ? 'h-10' : 'h-11'
      } shrink-0 border-b border-[var(--letra-border)] bg-[var(--letra-chrome-bg)] select-none pr-3 ${
        isMac ? 'pl-[78px]' : 'pl-3'
      }`}
    >
      {/* Left Cluster: Sidebar & File Actions (hidden in Focus Mode) */}
      <div className="flex items-center gap-1 letra-no-drag">
        {!focusMode ? (
          <>
            <button
              type="button"
              title="Toggle Sidebar (⌘/Ctrl + \)"
              onClick={onToggleSidebar}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                sidebarVisible
                  ? 'bg-[var(--letra-hover)] text-[var(--letra-fg)]'
                  : 'text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
              }`}
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <div className="w-px h-4 mx-1 bg-[var(--letra-border)]" />

            <button
              type="button"
              title="New Document (⌘/Ctrl + N)"
              onClick={onNewFile}
              className="p-1.5 rounded-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4" />
            </button>

            {/* Open + Open Recent Split Dropdown */}
            <div ref={openRef} className="relative flex items-center">
              <button
                type="button"
                title="Open .md or .letra File (⌘/Ctrl + O)"
                onClick={onOpenFile}
                className="p-1.5 rounded-l-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
              >
                <FolderOpen className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Open Recent & Workspace Options"
                aria-label="Open and recent files menu"
                onClick={() => setOpenMenuOpen((v) => !v)}
                className="px-0.5 py-1.5 rounded-r-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
              >
                <ChevronDown className="w-3 h-3" />
              </button>

              {openMenuOpen && (
                <div className="absolute left-0 top-9 z-50 w-64 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] shadow-xl p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenuOpen(false);
                      onOpenFile();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-1.5 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[var(--letra-muted)]" />
                    <span>Open File…</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenuOpen(false);
                      onOpenFolder();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-1.5 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
                    <span>Open Folder…</span>
                  </button>

                  <div className="my-1 border-t border-[var(--letra-border)]" />
                  <div className="flex items-center justify-between px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--letra-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Open Recent
                    </span>
                    {recentFiles.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onClearRecentFiles();
                          setOpenMenuOpen(false);
                        }}
                        className="inline-flex items-center gap-0.5 text-[10px] normal-case font-normal text-[var(--letra-muted)] hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-2.5 h-2.5" /> Clear
                      </button>
                    )}
                  </div>

                  {recentFiles.length === 0 ? (
                    <div className="px-2.5 py-2 text-[11px] text-[var(--letra-muted)]">
                      No recent documents
                    </div>
                  ) : (
                    <div className="max-h-56 overflow-y-auto space-y-0.5">
                      {recentFiles.slice(0, 8).map((entry) => (
                        <button
                          key={entry.filePath}
                          type="button"
                          title={entry.filePath}
                          onClick={() => {
                            setOpenMenuOpen(false);
                            onOpenRecentFile(entry.filePath);
                          }}
                          className="flex items-center gap-2 w-full px-2.5 py-1.5 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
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
              )}
            </div>

            {/* Save + Format Dropdown (.md / .letra) */}
            <div ref={saveRef} className="relative flex items-center">
              <button
                type="button"
                title="Save (⌘/Ctrl + S)"
                onClick={onSaveFile}
                className={`relative p-1.5 rounded-l-lg transition-colors cursor-pointer ${
                  isDirty
                    ? 'text-indigo-500 hover:bg-indigo-500/10'
                    : 'text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
                }`}
              >
                <Save className="w-4 h-4" />
                {isDirty && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                )}
              </button>
              <button
                type="button"
                title="Save Options (.md or .letra)"
                aria-label="Save format options"
                onClick={() => setSaveMenuOpen((v) => !v)}
                className="px-0.5 py-1.5 rounded-r-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
              >
                <ChevronDown className="w-3 h-3" />
              </button>

              {saveMenuOpen && (
                <div className="absolute left-0 top-9 z-50 w-56 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] shadow-xl p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSaveMenuOpen(false);
                      onSaveFile();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5 text-[var(--letra-muted)]" />
                    <div>
                      <div className="font-medium">Save</div>
                      <div className="text-[10px] text-[var(--letra-muted)]">Save current document</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSaveMenuOpen(false);
                      onSaveAsMarkdown();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-sky-500" />
                    <div>
                      <div className="font-medium">Save As Markdown (.md)…</div>
                      <div className="text-[10px] text-[var(--letra-muted)]">Plain .md + ./assets/ folder</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSaveMenuOpen(false);
                      onSaveAsLetra();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <Package className="w-3.5 h-3.5 text-indigo-500" />
                    <div>
                      <div className="font-medium">Save As .letra Package…</div>
                      <div className="text-[10px] text-[var(--letra-muted)]">Self-contained ZIP with assets</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <span className="text-[11px] font-medium text-[var(--letra-muted)] pl-1">
            Focus Mode
          </span>
        )}
      </div>

      {/* Center Cluster: View Mode Segmented Switcher */}
      <div className="flex items-center justify-center letra-no-drag">
        <div className="inline-flex items-center p-0.5 rounded-lg bg-[var(--letra-segment-bg)] border border-[var(--letra-border)]">
          {(
            [
              ['raw', 'Raw', <Code2 key="r" className="w-3.5 h-3.5" />],
              ['split', 'Split', <Columns2 key="s" className="w-3.5 h-3.5" />],
              ['preview', 'Preview', <Eye key="p" className="w-3.5 h-3.5" />],
            ] as Array<[ViewMode, string, React.ReactNode]>
          ).map(([mode, label, icon]) => {
            const active = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeViewMode(mode)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--letra-elevated)] text-[var(--letra-fg)] shadow-xs'
                    : 'text-[var(--letra-muted)] hover:text-[var(--letra-fg)]'
                }`}
              >
                {icon}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Cluster: Preview Settings, Focus Mode, Import Asset, Export, Theme */}
      <div className="flex items-center justify-end gap-1.5 letra-no-drag">
        {viewMode !== 'raw' && (
          <div ref={previewSettingsRef} className="relative">
            <button
              type="button"
              title="Preview Settings (⌘/Ctrl + Shift + P)"
              onClick={() => onSetPreviewSettingsOpen(!previewSettingsOpen)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
                previewSettingsOpen || canvasMode === 'page'
                  ? 'border-indigo-500/50 bg-indigo-500/12 text-indigo-500'
                  : 'border-[var(--letra-border)] text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline">Preview Settings</span>
            </button>

            {previewSettingsOpen && (
              <div className="absolute right-0 top-9 z-50">
                <PreviewSettingsPopover
                  canvasMode={canvasMode}
                  onChangeCanvasMode={onChangeCanvasMode}
                  settings={pageSettings}
                  onChangeSettings={onChangePageSettings}
                  forceWhitePaper={forceWhitePaper}
                  onToggleForceWhitePaper={onToggleForceWhitePaper}
                  isDarkTheme={isDarkTheme}
                  onClose={() => onSetPreviewSettingsOpen(false)}
                />
              </div>
            )}
          </div>
        )}

        {/* Focus Mode Toggle */}
        <button
          type="button"
          title={focusMode ? 'Exit Focus Mode (Esc or ⌘/Ctrl + Shift + F)' : 'Focus Mode (⌘/Ctrl + Shift + F)'}
          onClick={onToggleFocusMode}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
            focusMode
              ? 'border-indigo-500 bg-indigo-500 text-white hover:bg-indigo-600'
              : 'border-[var(--letra-border)] text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
          }`}
        >
          {focusMode ? (
            <>
              <Minimize2 className="w-3.5 h-3.5 shrink-0" />
              <span>Exit Focus</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">Focus</span>
            </>
          )}
        </button>

        {!focusMode && (
          <>
            <button
              type="button"
              title="Import Image or Asset (⌘/Ctrl + Shift + I)"
              onClick={onImportAsset}
              className="p-1.5 rounded-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
            </button>

            {/* Export Dropdown */}
            <div ref={exportRef} className="relative">
              <button
                type="button"
                disabled={exporting}
                title="Export Document"
                onClick={() => setExportMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">{exporting ? 'Exporting…' : 'Export'}</span>
              </button>

              {exportMenuOpen && (
                <div className="absolute right-0 top-9 z-50 w-48 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] shadow-xl p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setExportMenuOpen(false);
                      onExportPdf();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 text-indigo-500" />
                    <div>
                      <div className="font-medium">Export as PDF…</div>
                      <div className="text-[10px] text-[var(--letra-muted)]">Honors Page settings</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExportMenuOpen(false);
                      onExportHtml();
                    }}
                    className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs text-left text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] cursor-pointer"
                  >
                    <FileCode2 className="w-3.5 h-3.5 text-emerald-500" />
                    <div>
                      <div className="font-medium">Export as HTML…</div>
                      <div className="text-[10px] text-[var(--letra-muted)]">Self-contained document</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Theme Switcher */}
            <div ref={themeRef} className="relative">
              <button
                type="button"
                title={`Theme: ${themeMode}`}
                onClick={() => setThemeMenuOpen((v) => !v)}
                className="p-1.5 rounded-lg text-[var(--letra-muted)] hover:text-[var(--letra-fg)] hover:bg-[var(--letra-hover)] transition-colors cursor-pointer"
              >
                <ThemeIcon className="w-4 h-4" />
              </button>

              {themeMenuOpen && (
                <div className="absolute right-0 top-9 z-50 w-36 rounded-xl border border-[var(--letra-border)] bg-[var(--letra-elevated)] shadow-xl p-1">
                  {(
                    [
                      ['system', 'System', <Monitor key="sys" className="w-3.5 h-3.5" />],
                      ['light', 'Light', <Sun key="lt" className="w-3.5 h-3.5" />],
                      ['dark', 'Dark', <Moon key="dk" className="w-3.5 h-3.5" />],
                    ] as Array<[ThemeMode, string, React.ReactNode]>
                  ).map(([mode, label, icon]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        onChangeThemeMode(mode);
                        setThemeMenuOpen(false);
                      }}
                      className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${
                        themeMode === mode
                          ? 'bg-indigo-500/12 text-indigo-500 font-medium'
                          : 'text-[var(--letra-fg)] hover:bg-[var(--letra-hover)]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {icon}
                        {label}
                      </span>
                      {themeMode === mode && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
};
