# CodeSnip | Next-Generation Code & Prompt Manager

<p align="center">
  <img src="https://img.shields.io/badge/Version-26Q4-00ADB5?style=for-the-badge" alt="Version 26Q4">
  <img src="https://img.shields.io/badge/Built%20with-Electron-47848F?style=for-the-badge" alt="Built with Electron">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License">
</p>

<p align="center">
  <a href="README_tr.md">
    <img src="https://img.shields.io/badge/Language-Turkish-red?style=for-the-badge" alt="Türkçe">
  </a>
  <a href="README.md">
    <img src="https://img.shields.io/badge/Language-English-blue?style=for-the-badge" alt="English">
  </a>
</p>

<p align="center">
  A modern, fast, offline-first desktop application for managing code snippets, terminal commands, and AI prompts.
</p>

<p align="center">
  <img width="1920" alt="CodeSnip application preview" src="https://github.com/user-attachments/assets/1e01968b-ef57-46bb-a8e7-743f0b2e65e5">
</p>

<p align="center">
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a> ·
  <a href="ROADMAP.md">Roadmap</a>
</p>

---

## Overview

**CodeSnip** is an Electron-based desktop application built to help developers and AI enthusiasts organize and reuse code snippets, terminal commands, and prompts.

Create categories, search your collection, copy code instantly, and share snippets through Base64-encoded data. CodeSnip stores its application data locally, keeping your personal collection on your device.

## Features

- **Snippet Management:** Organize and manage reusable code snippets.
- **Spotlight Search:** Quickly find content with an intuitive search interface.
- **Quick Actions:** Add and access snippets directly through supported shortcuts.
- **Snippet Sharing:** Share snippet data using Base64 encoding.
- **Multilingual Interface:** Turkish, English, and Spanish language support.
- **Category Management:** Keep snippets organized into categories.
- **Local Storage:** Store your collection on your device.
- **Offline-Oriented Design:** Core functionality is designed to work without an internet connection.
- **Liquid Glass Interface:** A modern desktop interface with a focus on clarity and usability.
- **Responsive Collections:** Snippets are rendered in batches, with only new code blocks highlighted and search input debounced.
- **Cross-Platform Builds:** A Windows setup wizard and portable executable, universal macOS DMG/ZIP/PKG, and Linux AppImage, DEB, RPM, and tar.gz packages.

> [!NOTE]
> CodeSnip is designed for local data storage and offline use. Features that depend on external resources, if any, may require an internet connection.

## Installation

### Run a packaged build

Download the package for your operating system from [GitHub Releases](https://github.com/CodeSnip-DevTeam/CodeSnip/releases). Prebuilt packages do not require Node.js or npm.

- **Windows:** `CodeSnip-Setup-26.4.0.exe` for a guided install with optional shortcuts and install-location selection, or the portable `.exe` with no installation.
- **macOS:** Universal `.dmg`, `.zip`, or `.pkg` for Apple Silicon and Intel. Builds are not signed/notarized by default, so macOS may show a security warning.
- **Linux x64:** Portable AppImage, installable `.deb` or `.rpm`, or generic `.tar.gz`.
- **Slackware and Gentoo:** Use the generic `.tar.gz`; install the system's Electron runtime libraries (GTK 3, NSS, X11/XCB, ALSA, and graphics-driver libraries) using the distribution's package manager before launching CodeSnip.

### Build from source

#### Prerequisites

- [Node.js](https://nodejs.org/) v22.12 or newer
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/CodeSnip-DevTeam/CodeSnip.git
```

### 2. Enter the project directory

```bash
cd CodeSnip
```

### 3. Install dependencies

```bash
npm install
```

### 4. Build for your current operating system

```bash
npm run dist:win    # Windows setup installer and portable EXE
npm run dist:win:setup # Windows setup installer only
npm run dist:mac    # macOS universal DMG, ZIP, and PKG
npm run dist:linux  # Linux AppImage, DEB, RPM, and tar.gz
```

Run the matching command on Windows, macOS, or Linux. Windows builds a setup wizard and portable EXE; macOS builds universal DMG, ZIP, and PKG packages; Linux builds portable AppImage, installable DEB/RPM packages, and a generic tar.gz archive. Build artifacts are written to `dist/`.

## Screenshots

<p align="center">
  <img width="1920" alt="CodeSnip screenshot 1" src="https://github.com/user-attachments/assets/e31ec191-3f60-4b64-9a4b-7a8306fd653d">
  <br><br>
  <img width="1920" alt="CodeSnip screenshot 2" src="https://github.com/user-attachments/assets/83036436-5c32-43c4-aa88-24eea23bbb24">
</p>

## Keyboard Shortcuts

| Shortcut | Description |
|---|---|
| `Ctrl + Shift + S` | Bring CodeSnip to the foreground and open Spotlight search, including when the application is in the background. |
| `Ctrl + Space` | Open or close Spotlight search while the application is active. |
| `Esc` | Close the open Spotlight search panel. |
| `Space` | Open the Quick Look preview for the selected search result. |
| `Arrow Up / Down` | Navigate through Spotlight search results. |
| `Enter` | Transfer the selected code to the main search bar or trigger the supported quick-add action. |

> [!NOTE]
> Shortcut availability may depend on the current application state and operating system.

## Technologies

- [Electron](https://www.electronjs.org/)
- JavaScript
- HTML5
- CSS3
- [Node.js](https://nodejs.org/)

## Project documentation

- [Contributing guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Roadmap](ROADMAP.md)
- [Türkçe README](README_tr.md)
- [Türkçe katkı rehberi](CONTRIBUTING_TR.md)
- [Türkçe güvenlik politikası](SECURITY_TR.md)
- [Türkçe yol haritası](ROADMAP_TR.md)

## License

CodeSnip is distributed under the [MIT License](LICENSE).

## Developer Team

[CodeSnip Development Team](https://github.com/CodeSnip-DevTeam)

---

<p align="center">
  Made for developers who want to keep their code close at hand.
</p>
