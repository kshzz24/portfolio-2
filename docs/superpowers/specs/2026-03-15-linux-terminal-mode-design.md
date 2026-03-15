# Linux Terminal Mode — Design Spec

## Goal

Add an interactive Linux terminal to the portfolio with a retro CRT aesthetic. The terminal serves as an alternative, coder-friendly way to explore the portfolio via typed commands. It exists in two forms: an embedded auto-demo section in the page scroll flow, and a fullscreen overlay toggled from the Navbar.

## Architecture

**Single terminal engine, dual mount points.**

One `Terminal` component powered by a `useTerminal` hook handles all command logic, input, history, and output rendering. It gets mounted in two independent contexts — each with its own hook instance (separate state).

### File Structure

```
components/
  terminal/
    Terminal.tsx            — Core terminal renderer (input, output, CRT wrapper)
    useTerminal.ts          — Hook: command parsing, history, output buffer
    CRTEffect.tsx           — CRT visual wrapper (scanlines, glow, curvature, flicker)
    commands/
      index.ts              — Command registry map
      whoami.ts
      about.ts
      skills.ts
      experience.ts
      projects.ts
      achievements.ts
      contact.ts
      resume.ts
      neofetch.ts
      ls.ts
      cd.ts
      cat.ts
      gitlog.ts
      help.ts
      clear.ts
      history.ts
      sudo.ts
  sections/
    TerminalSection.tsx     — Embedded section with auto-demo
  shared/
    TerminalOverlay.tsx     — Fullscreen overlay
```

### Data Flow

- All commands import content from `lib/data.ts` — no hardcoded strings in command handlers
- A new `neofetchData` object is added to `lib/data.ts` for neofetch-specific values
- A new `gitLogStory` array is added to `lib/data.ts` for stylized commit entries
- A new `readmeContent` string is added to `lib/data.ts` for `cat README.md` output
- `useTerminal` hook manages: `outputLines[]`, `commandHistory[]`, `currentInput`, `historyIndex`
- Each command handler is a function that receives args and returns `TerminalLine[]` or `Promise<TerminalLine[]>` (for async commands like `git log --real`)
- Output buffer capped at 500 lines — oldest lines discarded when exceeded

### Types

```ts
interface TerminalLine {
  text: string;
  color?: string;       // hex color override
  bold?: boolean;
  link?: string;        // if set, text becomes a clickable <a>
}

type CommandHandler = (args: string[], context: CommandContext) => TerminalLine[] | Promise<TerminalLine[]>;

interface CommandContext {
  history: string[];           // for `history` command
  clearOutput: () => void;     // for `clear` command
  onNavigate?: (section: string) => void;  // for `cd` command — scrolls + closes overlay
}

// Registry is a plain object: Record<string, CommandHandler>
// Multi-word commands (e.g., "git log") are registered with space-joined keys
// The registry lookup splits user input and tries longest match first:
//   "git log --real" → tries "git log" key, passes ["--real"] as args
//   "cd about" → tries "cd" key, passes ["about"] as args
```

### Command Routing

The command registry uses longest-prefix matching:
1. Split input into tokens
2. Try joining all tokens as a key (e.g., `"git log"`)
3. If no match, try fewer tokens (e.g., `"git"`) with remaining as args
4. If no match at all, return "command not found"

This allows `git log` and `sudo hire-me` to be registered as `"git log"` and `"sudo hire-me"` keys, while `git log --real` passes `["--real"]` as args to the `"git log"` handler.

---

## CRT Visual Effects

All CSS-only (no canvas). Wrapped in `CRTEffect.tsx`.

| Effect | Implementation |
|--------|---------------|
| Scanlines | `::after` pseudo-element, repeating 2px horizontal lines, ~5% opacity |
| Screen curvature | Subtle `border-radius` + `perspective` transform |
| Phosphor glow | `text-shadow: 0 0 5px` on characters + `box-shadow` on container |
| Flicker | CSS animation, opacity 0.97→1.0 at ~30ms, respects `prefers-reduced-motion` |
| Vignette | Radial gradient overlay darkening edges |
| Bezel | Dark gray border frame around terminal |

### Color Scheme (inside terminal only)

| Role | Color |
|------|-------|
| Background | `#0a0a0a` |
| Text (default) | `#00ff41` (phosphor green) |
| Highlights | `#00d4ff` (cyan) |
| Errors | `#ff5555` |
| Muted | `#555555` |

### Typography

- Font: `IBM Plex Mono` (already loaded in `layout.tsx` as `--font-ibm-plex-mono` — no new font dependency needed)
- Size: 13–14px
- Line height: 1.6

### Prompt

```
visitor@kshzz24:~$
```

---

## Commands

18 commands total. Each is a separate file exporting a handler function.

### Navigation & Portfolio

| Command | Description | Output |
|---------|-------------|--------|
| `whoami` | Identity | Name, role, tagline — single line |
| `about` | Bio | Bio paragraphs from `aboutBio` in data.ts |
| `skills` | Skills list | Grouped by domain, colored domain headers |
| `experience` | Work history | Company, role, period, highlights — man-page style |
| `projects` | Project list | Table: name, stack tags, GitHub/Live links |
| `achievements` | Ratings | Competitive programming stats with colored badges |
| `contact` | Contact info | Email, GitHub, LinkedIn — clickable links (open in new tab) |
| `resume` | Download CV | Creates a hidden `<a>` with `href={meta.resumeUrl}` and `download` attribute, clicks it programmatically, removes it. Prints `Downloading resume...` confirmation |

### Coder Vibes

| Command | Description | Output |
|---------|-------------|--------|
| `neofetch` | Dev specs | ASCII `</>` art on left + system info on right |
| `cat README.md` | Portfolio summary | Prints `meta.name`, `meta.role`, `meta.tagline`, then a list of available sections with one-line descriptions. Content sourced from `readmeContent` in `lib/data.ts` |
| `ls` | List files | `about.txt`, `skills.txt`, `projects.txt`, `experience.txt`, `achievements.txt`, `contact.txt`, `github.txt`, `README.md` |
| `cat <file>` | Read file | `cat about.txt` outputs same as `about` command, `cat skills.txt` same as `skills`, etc. `cat github.txt` outputs GitHub profile link and username. Only `ls`-listed files are valid. Invalid file → `cat: <file>: No such file or directory` |
| `cd <section>` | Navigate | In overlay: closes terminal, scrolls to section. In embedded terminal: scrolls page to section, terminal stays in scroll flow. Valid sections: `about`, `experience`, `projects`, `skills`, `achievements`, `contact`, `github`. Invalid section → `bash: cd: <section>: No such directory` |
| `git log` | Story commits | Stylized fake commits telling career story |
| `git log --real` | Real commits | Fetches from GitHub API (see Git Log Real section below) |
| `help` | Command list | Two-column list: command + description |
| `clear` | Clear screen | Empties output buffer |
| `history` | Command history | Numbered list of previously typed commands |
| `sudo hire-me` | Easter egg | See Sudo Hire-Me section below |

### Unknown Commands

```
bash: <command>: command not found
```

---

## Input Behavior

- **Up/Down arrows:** Cycle through command history
- **Tab:** Autocomplete command names. First press completes to the common prefix of all matches. Second Tab press lists all matching commands. Arguments are not autocompleted.
- **Ctrl+C:** Clears current input line, prints a new prompt
- **Ctrl+L:** Equivalent to `clear` command
- **Enter:** Submit command, output appears instantly (no typing animation for responses)
- **Cursor:** Blinking block character (`█`) via CSS animation
- **Scroll:** Terminal output area scrolls independently, auto-scrolls to bottom on new output

---

## Neofetch Output

```
        ╱╲                   visitor@kshzz24
       ╱  ╲                  ─────────────────
      ╱ ╱╲ ╲                 OS:        Arch Linux (btw)
     ╱ ╱╱╲╲ ╲                Editor:    VS Code / Neovim
    ╱ ╱╱  ╲╲ ╲               Languages: C++, Python, TypeScript, Go
   ╱ ╱╱ <╱> ╲╲ ╲             Shell:     zsh + oh-my-zsh
  ╱ ╱╱      ╲╲ ╲             Terminal:  Alacritty
 ╱ ╱╱________╲╲ ╲            Uptime:    2+ yrs in dev
╱╱______________╲╲           Repos:     15+
                             CF Rating: 1400+
                             LC Rating: 1800+
```

ASCII art: stylized `</>` code symbol inside a geometric diamond shape. Rendered in phosphor green. Right-side specs pulled from `neofetchData` in `lib/data.ts`.

---

## Git Log (Stylized)

```
commit a1b2c3d (HEAD -> main)
Author: kshzz24 <kshzz24@github>
Date:   2024

    feat: shipped MyTube — full-stack video platform

commit e4f5g6h
Author: kshzz24 <kshzz24@github>
Date:   2024

    feat: built NodeBase — workflow automation engine

commit i7j8k9l
Author: kshzz24 <kshzz24@github>
Date:   2023

    achievement: crossed 1400+ on Codeforces

commit m0n1o2p
Author: kshzz24 <kshzz24@github>
Date:   2023

    feat: solved 500+ problems on LeetCode

commit q3r4s5t
Author: kshzz24 <kshzz24@github>
Date:   2022

    init: started B.Tech at Jaypee Institute
```

Displayed with colored hashes (cyan), author (green), dates (muted).

---

## Mount Point 1: Embedded Section (`TerminalSection.tsx`)

- **Position:** Between Achievements and Contact in `page.tsx`
- **Wrapped in:** `CinematicSection` (same as other sections)
- **Header:** Section label "Terminal" + heading "Interactive Shell" (matches existing section header pattern)
- **Terminal window:** ~20–25 visible lines
- **Auto-demo:** On `whileInView` trigger:
  1. Types `neofetch` character-by-character (typing animation, ~60ms per char)
  2. After "Enter", output appears instantly
  3. Input line becomes active with blinking cursor
  4. Hint below terminal: `Type 'help' for available commands...` (muted text, fades in)
- **Fully interactive** after demo completes

---

## Mount Point 2: Fullscreen Overlay (`TerminalOverlay.tsx`)

- **Trigger:** `>_` icon button in Navbar, positioned after the last nav link
- **Open animation:** Framer Motion `AnimatePresence` — CRT power-on effect (horizontal line at center expands to full height, then width fills)
- **Layout:** `fixed inset-0 z-50` covering entire viewport
- **Close:** `Escape` key or `✕` button in top-right corner (outside the CRT bezel)
- **Body scroll:** Locked when overlay is open (`document.body.style.overflow = 'hidden'`)
- **Initial state:** Empty output, blinking cursor, no auto-demo
- **Close animation:** Reverse power-on (shrinks to horizontal line, fades)

### State Management

- `terminalOpen` boolean lives in `app/page.tsx`
- Passed to `Navbar` (for toggle button) and `TerminalOverlay` (for render)
- Each mount point creates its own `useTerminal()` instance — no shared state

### Navbar Changes

- New `>_` icon button (using `Terminal` icon from lucide-react) added after nav links
- When overlay is open: icon glows with `accent-primary` color + `shadow-glow`
- On mobile: icon appears in the top nav bar (always visible, not inside mobile menu)

---

## Accessibility

- Terminal output is inside an `aria-live="polite"` region
- Input has `aria-label="Terminal input"`
- All clickable links in output are proper `<a>` tags with `target="_blank"` and `rel="noopener noreferrer"`
- CRT flicker animation disabled when `prefers-reduced-motion: reduce` is set
- Escape key closes overlay (standard modal behavior)
- Focus trapped inside overlay when open

---

## Mobile Considerations

- Terminal is fully functional on mobile (touch keyboard for input)
- CRT curvature effect reduced on small screens (less perspective distortion)
- Embedded section: terminal window height reduced to ~15 lines on mobile
- Font size stays at 13px minimum for readability
- Auto-demo still plays on mobile

---

## Git Log --real (GitHub API)

- **Endpoint:** `https://api.github.com/users/{meta.githubUsername}/events` (client-side fetch, no auth)
- **Filter:** `PushEvent` type only
- **Display:** Last 10 matching events, formatted as:
  ```
  commit <sha7> <repo>: <commit message>
  ```
- **Rate limit handling:** On 403 response, display: `error: GitHub API rate limit exceeded (60/hr). Try again later.`
- **Loading state:** Display `Fetching commits from GitHub...` while waiting
- **Network error:** Display `error: could not reach api.github.com`

---

## Sudo Hire-Me (Easter Egg)

Exact flow:
1. User types `sudo hire-me`, presses Enter
2. Output: `[sudo] password for visitor: ` — input switches to password mode
3. User types anything — characters display as `*` (asterisks)
4. On Enter with non-empty input:
   - 500ms delay, then: `✓ Permission granted.`
   - Then: `Sending hire signal... 📡`
   - Then: contact info (email, LinkedIn, GitHub) as clickable links
5. On Enter with empty input:
   - `sudo: Authentication failure.`
   - Returns to normal prompt

---

## Auto-Demo Behavior

- The auto-demo runs once (`viewport={{ once: true }}`)
- If the user scrolls away mid-demo, the demo continues in the background
- On re-entry, the terminal shows whatever state the demo reached
- Once the demo completes (neofetch output rendered), the terminal is fully interactive
- The demo does NOT restart on subsequent scroll-into-views
