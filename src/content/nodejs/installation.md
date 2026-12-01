---
title: "Installing Node.js (Windows & Linux)"
slug: "nodejs/installation"
category: "Node.js"
description: "Step-by-step instructions to install Node.js LTS cleanly on Windows and Linux, manage multiple versions, and understand every verification command."
difficulty: "beginner"
prerequisites:
  - "Introduction to Node.js & Architecture"
relatedTopics:
  - "nodejs/npm-and-package-json"
  - "nodejs/runtime"
previousTopic: "nodejs"
nextTopic: "nodejs/npm-and-package-json"
---

## Choosing the Right Release (LTS vs Current)

Before installing Node.js, pick the **LTS (Long-Term Support)** version (even-numbered releases such as `v22` or `v24`):

- **LTS (Recommended)**: Receives 30 months of security patches and stability fixes—ideal for backend production services and learning.
- **Current**: Odd-numbered releases showcasing experimental features with shorter support windows.

> [!TIP]
> Most teams use a **version manager** (`nvm` on Linux/macOS, `nvm-windows` on Windows) so you can switch between Node.js versions per project without administrator permission errors.

## Installing on Windows

### Option 1: Using `winget` (Windows 10 / 11 Built-in Package Manager)

Open **PowerShell** or **Windows Terminal** and run:

```bash
winget install OpenJS.NodeJS.LTS
```

- `winget install`: Downloads and installs verified software using Microsoft's official package manager.
- `OpenJS.NodeJS.LTS`: Package ID for the official Long-Term Support Node.js installer (includes `npm`).

After installation completes, **close and reopen** PowerShell so the updated `PATH` takes effect.

### Option 2: Using `nvm-windows` (Recommended for Multiple Versions)

1. Download the latest `nvm-setup.exe` installer from the official `coreybutler/nvm-windows` GitHub releases page and run it.
2. Open a **new** PowerShell window as Administrator (or with Developer Mode enabled) and install/activate the latest LTS release:

```bash
nvm install lts
nvm use lts
```

- `nvm install lts`: Downloads the latest Node.js LTS binary.
- `nvm use lts`: Switches the active `node` and `npm` commands to that LTS version.

### Option 3: Direct `.msi` Installer

Download the Windows `.msi` LTS installer directly from [nodejs.org](https://nodejs.org/) and follow the setup wizard (keep **"Add to PATH"** enabled).

## Installing on Linux

### Option 1: Using `nvm` (Recommended on Ubuntu, Debian, Fedora, Arch)

Using **`nvm` (Node Version Manager)** installs Node.js inside your user home directory (`~/.nvm`), avoiding `sudo` permission issues when installing global npm tools:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

- `curl -o-`: Downloads the `nvm` install script and writes it to standard output (`-`), piped into `bash`.

Reload your shell configuration (or open a new terminal), then install Node.js LTS:

```bash
source ~/.bashrc
nvm install --lts
nvm use --lts
```

- `source ~/.bashrc`: Loads `nvm` into your current terminal session (`~/.zshrc` if you use Zsh).
- `nvm install --lts`: Downloads, verifies, and installs the latest LTS Node.js release.
- `nvm use --lts`: Activates the installed LTS release for your shell.

### Option 2: Official NodeSource Repository (Ubuntu / Debian Servers)

For production Linux servers or Docker images where you want a single system-wide LTS version via `apt`:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
```

- `curl -fsSL`: Fails silently on HTTP errors (`-f`), hides progress noise (`-sS`), and follows redirects (`-L`).
- `sudo -E bash -`: Runs the repository setup script as root while preserving environment variables (`-E`).
- `sudo apt-get install -y nodejs`: Installs Node.js and `npm` non-interactively (`-y`).

## Verifying Your Installation

On both Windows and Linux, run these verification commands:

```bash
node -v
npm -v
which node
```

- `node -v`: Prints the active Node.js version (for example, `v22.23.1`).
- `npm -v`: Prints the bundled `npm` CLI version (for example, `10.9.8`).
- `which node` (Linux/macOS) or `where.exe node` (Windows PowerShell): Shows the exact path of the `node` executable being invoked—useful when troubleshooting duplicate installations.

Expected output:

```text
v22.23.1
10.9.8
/home/dev/.nvm/versions/node/v22.23.1/bin/node
```

## Running Your First Script & Watch Mode

Create a file named `hello.js`:

```js
console.log(`Node.js ${process.version} running on ${process.platform}`)
```

Run it once, or run it in **watch mode** so Node.js restarts automatically whenever you save changes:

```bash
node hello.js
node --watch hello.js
```

- `node hello.js`: Executes `hello.js` and exits when finished.
- `node --watch hello.js`: Built-in file watcher (Node.js v18.11+) that automatically restarts your script or server on edits—no external `nodemon` package required!

## Common Mistakes

- **Running `npm install -g` with `sudo` on Linux**: Modifying system-owned directories with `sudo` leads to broken file permissions later. Prefer `nvm` so everything lives under your user directory.
- **Using an outdated OS distro package**: Default `apt install nodejs` on older Ubuntu releases often installs an ancient Node version (like v12 or v18). Always verify with `node -v`.

## Summary

Installing Node.js via `winget` / `nvm-windows` on Windows or `nvm` / NodeSource on Linux gives you the LTS runtime, `npm`, and built-in tools like `node --watch`. Next, let's examine `npm`, `npx`, and `package.json`.
