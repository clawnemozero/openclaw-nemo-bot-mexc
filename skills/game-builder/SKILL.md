---
name: game-builder
description: Build or update HTML/CSS/JavaScript browser games and game hubs. Use when creating playable games, hub pages, game catalogs, or game admin UIs. Commit/versioning guidance: include a visible version in the published URL or displayed link text when the user requests versioned game links.
---

# Game Builder

## Core rule
- Build browser games and hubs with HTML, CSS, and JavaScript unless the user asks otherwise.
- Keep the UI responsive and mobile-friendly.
- When the user wants a versioned release link, show the version at the end of the web link or link label.
- If the hub has public/admin separation, make the public view read-only and keep admin behind login.
- Follow delivery workflow: code locally → expose local app via ngrok tunnel → test on tunnel URL → ask user confirmation → then commit/push production.

## Typical patterns
- Use localStorage for lightweight persistence when no backend is requested.
- Prefer simple, deterministic gameplay loops and clear UI states.
- For hubs/catalogs, separate public viewing from admin editing when possible.

## Versioning
- If a user asks for a versioned game link, append the version in the final displayed URL or label, such as `https://example.com/?v=1.0.0` or `Game v1.0.0`.
- Keep the version consistent with any release notes or commit version tags.
