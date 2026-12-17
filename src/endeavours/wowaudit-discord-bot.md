## Overview

My WoW team keeps its characters and professions in WoWAudit. This bot brings that data into our Discord, so anyone can find out who can craft something without leaving the chat.

## Features

- **/craft item**: who on the team can craft a recipe. The name autocompletes, and a Wowhead link works too.
- **/craft profession**, **/craft member** and **/craft missing**: everyone with a profession by skill, one member's professions, and the recipes nobody on the team knows yet.
- **Plain chat**: "who can craft $Flask of Supreme Power" gets the recipe card as a reply, and "any blacksmiths?" gets the profession card. It understands many phrasings, short forms such as BS, LW and engi, and small typos.
- When several recipes match, a dropdown lets the person who asked pick one. The same question asked again within 2 minutes links to the earlier answer instead of posting it twice.
- Recipe cards list every reagent and quantity from Blizzard's Game Data API, linked to Wowhead.
- Replies are private, with a button to share them to the channel. Crafters show as @mentions that never ping anyone.

## How it's built

- About 2,700 lines of Python 3.12 with discord.py and aiohttp, typed with mypy, linted with ruff and tested with pytest.
- Locked down: it only answers in allowlisted servers and leaves any other server it's added to, ignores DMs, has per-user cooldowns, and never logs secrets.
- Runs in a hardened Docker container: not as root, with a read-only file system, no extra permissions and no open ports.
- GitHub Actions runs the checks on every push; deploys to the server are started by hand.

## Next

Roster, weekly reset, Great Vault and Mythic+ progress, attendance and raid commands, all from WoWAudit.
