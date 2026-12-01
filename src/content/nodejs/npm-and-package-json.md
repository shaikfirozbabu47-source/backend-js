---
title: "npm, npx & package.json"
slug: "nodejs/npm-and-package-json"
category: "Node.js"
description: "Learn how npm manages third-party backend dependencies, how npx executes CLI tools without clutter, and how package.json configures every Node.js project."
difficulty: "beginner"
prerequisites:
  - "Installing Node.js (Windows & Linux)"
relatedTopics:
  - "npm-packages/package-management"
  - "javascript/es-modules"
  - "nodejs/built-in-modules-path"
previousTopic: "nodejs/installation"
nextTopic: "nodejs/built-in-modules-path"
---

## What Is `npm`?

**npm (Node Package Manager)** is both the world's largest registry of open-source JavaScript packages and the CLI tool bundled with Node.js to install, update, and run scripts in your project.

When you install packages such as `express` or `mysql2`:

- Source packages are downloaded into the local **`node_modules/`** directory.
- Exact resolved versions and integrity hashes are recorded in **`package-lock.json`** so every teammate and production server installs the exact same dependency tree.

## Essential `npm` and `npx` Commands

| Command | Purpose |
| --- | --- |
| `npm init -y` | Creates a default `package.json` in the current folder without interactive prompts (`-y`). |
| `npm install express` | Downloads `express` into `node_modules/` and adds it to `"dependencies"`. |
| `npm install -D vitest` | Installs a dev-only tool (`-D` / `--save-dev`) into `"devDependencies"`. |
| `npm install` | Installs all dependencies listed in `package.json` (run after cloning a repo). |
| `npm ci` | Clean install strictly from `package-lock.json`—ideal for CI/CD and production builds. |
| `npm uninstall express` | Removes `express` from `node_modules/` and `package.json`. |
| `npm run dev` | Executes the custom `"dev"` command defined under `"scripts"` in `package.json`. |
| `npx <tool>` | Runs a CLI package from local `node_modules/.bin` or downloads and executes it temporarily without global installation. |

### `npm` vs `npx`

- Use **`npm`** to manage dependencies and run project scripts (`npm install express`, `npm run start`).
- Use **`npx`** to execute one-off CLI commands or local binaries without polluting your global system:

```bash
# Scaffolds a project using the latest remote CLI without installing it globally
npx create-vite@latest my-app

# Runs a locally installed devDependency binary directly from node_modules/.bin
npx oxlint
```

> [!NOTE]
> `npm start` and `npm test` are built-in shortcuts that do not require `run`, whereas custom script names like `dev` or `lint` require `npm run dev` and `npm run lint`.

## Inside `package.json`

Every Node.js backend project has a **`package.json`** manifest at its root describing project metadata, module type, scripts, and dependencies:

```json
{
  "name": "notes-api",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  },
  "dependencies": {
    "express": "^5.1.0",
    "mysql2": "^3.14.0"
  },
  "devDependencies": {
    "oxlint": "^1.94.0"
  },
  "engines": {
    "node": ">=22.0.0"
  }
}
```

### Key `package.json` Fields Explained

- **`"type": "module"`**: Enables ES Modules (`import` / `export`) across `.js` files in the project.
- **`"private": true`**: Prevents accidentally publishing a private backend application to the public npm registry.
- **`"scripts"`**: Shortcuts executed via `npm run <name>` (or `npm start`).
- **`"dependencies"`**: Packages required in production at runtime (`express`, `mysql2`, `dotenv`).
- **`"devDependencies"`**: Tools needed only during development or testing (linters, test runners).
- **`"engines"`**: Documents the minimum Node.js version required to run the server.

### Understanding Semantic Versioning (`^` and `~`)

Package versions follow **`MAJOR.MINOR.PATCH`** (for example, `5.1.0`):

- **`MAJOR`** (`5`): Breaking API changes.
- **`MINOR`** (`1`): Backward-compatible new features.
- **`PATCH`** (`0`): Backward-compatible bug fixes.
- **`^5.1.0` (Caret)**: Allows updates to any minor or patch release below `6.0.0` (`>=5.1.0 <6.0.0`).
- **`~5.1.0` (Tilde)**: Allows only patch updates (`>=5.1.0 <5.2.0`).

## Working Walkthrough: Initializing a Backend Project

```bash
mkdir notes-api && cd notes-api
npm init -y
npm pkg set type="module"
npm install express
```

- `mkdir notes-api && cd notes-api`: Creates the project directory and enters it.
- `npm init -y`: Generates `package.json`.
- `npm pkg set type="module"`: Configures ES Modules cleanly from the CLI.
- `npm install express`: Installs Express and creates `package-lock.json` and `node_modules/`.

> [!WARNING]
> Always commit `package.json` and `package-lock.json` to Git, and **always add `node_modules/` to `.gitignore`**. Never commit `node_modules/` to version control—it contains thousands of generated files that can be recreated anytime with `npm install`.

## Common Mistakes

- **Installing production packages with `-D`**: Putting `express` inside `devDependencies` can break production deployments that run `npm install --omit=dev`.
- **Deleting `package-lock.json` when debugging**: `package-lock.json` guarantees reproducible builds across developer laptops and servers. Only regenerate it intentionally when updating packages.

## Summary

`npm` installs and locks your project's packages, `npx` executes local or remote CLI tools cleanly, and `package.json` serves as the central configuration manifest for scripts, module format, and dependencies.
