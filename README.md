# SHADOW PROTOCOL

### Cybersecurity CTF Lab | Capture The Flag

Shadow Protocol is a self-hosted cybersecurity Capture The Flag (CTF) environment developed as a practical Cyber Security Professional (CSP) project.

The project provides a dark-themed web interface where participants investigate challenges, discover flags, and submit them for server-side verification.

## Project Status

**Development – Testing Pending**

The website interface and flag-verification API have been prepared. Full end-to-end testing is still pending.

## Features

- Seven cybersecurity challenges.
- Individual flag submission for each challenge.
- Server-side SHA-256 flag verification.
- PHP backend with SQLite database integration.
- No player registration or accounts.
- No leaderboard or player scoring system.
- No persistent player submission records.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- PHP
- SQLite
- Apache HTTP Server
- Ubuntu Server
- Kali Linux
- Oracle VirtualBox

## Challenge Categories

1. Reconnaissance
2. Web Enumeration
3. File Investigation
4. Cryptography
5. System Access
6. Privilege Escalation
7. Final Challenge

## Project Architecture

```text
Shadow-Protocol/
├── index.html
├── assets/
│   ├── portal.css
│   └── portal.js
├── api/
│   ├── config.example.php
│   ├── challenges.php
│   └── submit.php
├── documentation/
├── screenshots/
├── README.md
└── .gitignore

## Step 6 — Create `.gitignore`

Run:

```bash
cat > .gitignore <<'EOF'
# Databases
*.sqlite
*.sqlite3
*.db
*.db-journal

# Backups
*.backup
*.bak
*.old
*-before-*
*.pre-dashboard

# Credentials and private configuration
.env
.env.*
config.php
*.pem
*.key
*.p12
*.pfx
id_rsa
id_ed25519

# Logs
*.log

# Operating system files
.DS_Store
Thumbs.db

# Temporary files
*.tmp
*.swp
*~
