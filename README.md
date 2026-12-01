# Letra

**Letra** is an elegant, print-ready desktop Markdown studio for **macOS** and **Linux**, built with Electron, React, TypeScript, and CodeMirror 6.

## Highlights

- **Raw, Split & Preview Views** — Switch seamlessly between Raw Markdown, resizable Split View (with optional synchronized scrolling), and Rendered Preview (`⌘/Ctrl + 1 / 2 / 3`).
- **Beyond Plain Markdown** — Full GFM (tables, checklists, footnotes), **LaTeX math** via KaTeX (`$...$`, `$$...$$`, `\(...\)`, `\[...\]`), **Mermaid diagrams**, syntax-highlighted code blocks, GitHub-style callouts (`> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`), and safely sanitized Markdown HTML.
- **Preview Settings** (`⌘/Ctrl + Shift + P`) — Available whenever preview is shown (**Split** or **Preview** mode):
  - **Canvas Mode**: Switch between **Open Canvas** (fluid reader) and **Page** (paginated print-ready sheets with **US Letter**, **US Legal**, **A4**, **A5**, **B5**, **Executive**, or **Custom** sizes in `in`/`mm`, orientation, customizable margins, running headers/footers with `{title}`, `{date}`, `{page}`, `{pages}`, and explicit page breaks via `<!-- pagebreak -->` or `\newpage`).
  - **Typography**: Switch between **Serif** and **Sans-Serif** fonts across headings and body text, adjust font size, and toggle **Divider After Heading**.
- **Portable `.letra` Packages & Markdown** — Save new documents as plain `.md` (with a co-located `./assets/` folder) or as a self-contained **`.letra`** package (a compressed ZIP containing `document.md`, `manifest.json`, and `assets/`). Open, edit, and drop/paste images directly inside `.letra` packages, or convert seamlessly between `.md` and `.letra`.
- **Adaptive Themes** — Light, Dark, and System (default, reacts live to OS appearance), plus optional White Paper Print Preview in Dark Mode.
- **Multi-Tab Workspace, Open Recent & Focus Mode** — Open multiple `.md` and `.letra` documents in tabs, pick up where you left off from **Open Recent** (in `File → Open Recent`, Top Bar, Sidebar, and the new-window Start Screen), or enter distraction-free **Focus Mode** (`⌘/Ctrl + Shift + F`).
- **Native Right-Click Menus** — Context menus for Cut/Copy/Paste, spellcheck, link/image copy, and quick actions across both Raw and Rendered views.
- **PDF & Standalone HTML Export** — Export crisp vector PDFs honoring Page settings, font choice, heading dividers, margins, and headers/footers, or export self-contained HTML documents.

---

## Installation

Download the latest prebuilt release for macOS or Linux from the [GitHub Releases page](https://github.com/BryanMorfe/letra/releases/latest).

### macOS

1. Download the macOS installer from [Releases](https://github.com/BryanMorfe/letra/releases/latest):
   - **Apple Silicon (M1 / M2 / M3 / M4):** `Letra-0.3.0-arm64.dmg` (or `Letra-0.3.0-arm64-mac.zip`)
2. Open the `.dmg` file and drag **Letra.app** into your **Applications** folder.
3. Because prebuilt releases are currently ad-hoc signed (not Apple-notarized), clear the macOS quarantine flag once after copying to `/Applications`:

```bash
xattr -cr /Applications/Letra.app
```

4. Launch **Letra** from Spotlight (`⌘ Space` → `Letra`) or `/Applications`.

> **Tip:** You can also right-click any `.md` or `.letra` file in Finder and choose **Open With → Letra**.

### Linux

Download either the universal **AppImage** or the Debian/Ubuntu **`.deb`** package from [Releases](https://github.com/BryanMorfe/letra/releases/latest):

#### Option 1: AppImage (Any Linux Distro)

```bash
chmod +x Letra-0.3.0.AppImage
./Letra-0.3.0.AppImage
```

> **Note (Ubuntu 22.04+ / Fedora):** AppImages require `libfuse2`. On Ubuntu/Debian, install it with `sudo apt install libfuse2` (or `libfuse2t64` on Ubuntu 24.04+). If you run into Electron sandbox permissions on some distros, run with `./Letra-0.3.0.AppImage --no-sandbox`.

#### Option 2: Debian / Ubuntu (`.deb`)

```bash
sudo apt install ./letra_0.3.0_amd64.deb
```

Then launch **Letra** from your application launcher or by running `letra` in your terminal.

---

## Keyboard Shortcuts

| Action | macOS | Linux |
| :--- | :--- | :--- |
| New Document | `⌘ N` | `Ctrl + N` |
| Open File / Folder | `⌘ O` / `⌘ ⇧ O` | `Ctrl + O` / `Ctrl + Shift + O` |
| Save / Save As | `⌘ S` / `⌘ ⇧ S` | `Ctrl + S` / `Ctrl + Shift + S` |
| Save as `.letra` Package | `⌘ ⌥ S` | `Ctrl + Alt + S` |
| Raw / Split / Preview | `⌘ 1` / `⌘ 2` / `⌘ 3` | `Ctrl + 1` / `Ctrl + 2` / `Ctrl + 3` |
| Preview Settings | `⌘ ⇧ P` | `Ctrl + Shift + P` |
| Focus Mode | `⌘ ⇧ F` | `Ctrl + Shift + F` |
| Toggle Sidebar | `⌘ \` | `Ctrl + \` |
| Import Image / Asset | `⌘ ⇧ I` | `Ctrl + Shift + I` |
| Export PDF / HTML | `⌘ E` / `⌘ ⇧ E` | `Ctrl + E` / `Ctrl + Shift + E` |

---

## Building from Source

Requires **Node.js 20+** and **npm**.

```bash
git clone https://github.com/BryanMorfe/letra.git
cd letra
npm install

# Run in development mode
npm run dev
```

### Verification & Packaging

```bash
npm run typecheck
npm test
npm run build

# Build native installers into release/
npm run package:mac    # macOS .dmg & .zip
npm run package:linux  # Linux .AppImage & .deb
```

## License

MIT © [Bryan Morfe](https://github.com/BryanMorfe)
